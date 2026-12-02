import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { Package } from '@pakhotels/db/schemas/package.schema';
import { Page } from '@pakhotels/db/schemas/page.schema';
import { RevalidateService } from '../revalidate/revalidate.service';
import { PLAN_BENEFITS, STATIC_PAGES } from './setup-content';
import { cityHtml } from './city-content';

/*
 * One-time data changes that ship with a release and run by themselves after
 * the deploy (`pm2 restart all`), so nothing has to be done by hand on the
 * server. Each job runs once — a document in `datamigrations` records it —
 * in one process only, ~40 s after start. AUTO_SETUP=false switches it off.
 *
 *   plans-v2         the benefits on the five plans (matched by name; prices
 *                    and listing limits untouched)
 *   static-pages-v1  About, Contact, Privacy Policy and Terms as Static Pages
 *                    (only those that do not exist yet)
 *   plans-v3         agent accounts on Agency too (3; Agency Plus 10), and
 *                    more listings and featured slots on both agency plans so
 *                    the agents have room. Numbers only ever go up — an
 *                    admin's higher figure stays — and prices are untouched.
 *                    Free's description now says a listing runs for a month.
 *   plans-v4-profile the public profile page becomes a plan benefit: on for
 *                    paid plans, off for Free (packages that already have the
 *                    switch set are left alone).
 *   static-pages-v2  the site's own pages, hotel edition: About, Contact,
 *                    Privacy, Terms, Cookie Policy, Disclaimer, Listing
 *                    Policy, Refund Policy and Safety Tips. Missing pages are
 *                    created; pages nobody has edited get the new wording.
 *   city-content-v1  the text under each city's hotel list (city.description),
 *                    from city-content.ts — only where the field is empty.
 */
@Injectable()
export class SetupService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SetupService.name);

  constructor(
    @InjectConnection() private readonly connection: Connection,
    @InjectModel(Package.name) private readonly packages: Model<Package>,
    @InjectModel(Page.name) private readonly pages: Model<Page>,
    private readonly revalidate: RevalidateService,
  ) {}

  onApplicationBootstrap() {
    if ((process.env.AUTO_SETUP ?? 'true').toLowerCase() === 'false') return;
    setTimeout(() => void this.run().catch((e) => this.logger.error(`Setup failed: ${e?.message}`)), 40_000).unref?.();
  }

  private async claim(id: string): Promise<boolean> {
    const col = this.connection.collection('datamigrations');
    try {
      await col.insertOne({ _id: id as any, status: 'running', startedAt: new Date() });
      return true;
    } catch (err: any) {
      if (err?.code !== 11000) throw err;
      const retry = await col.findOneAndUpdate(
        { _id: id as any, $or: [{ status: 'failed' }, { status: 'running', startedAt: { $lt: new Date(Date.now() - 3600_000) } }] },
        { $set: { status: 'running', startedAt: new Date() } },
      );
      return !!retry;
    }
  }

  private async finish(id: string, status: 'done' | 'failed', result: unknown) {
    await this.connection.collection('datamigrations').updateOne({ _id: id as any }, { $set: { status, result, finishedAt: new Date() } });
  }

  private async job(id: string, fn: () => Promise<unknown>) {
    if (!(await this.claim(id))) return;
    try {
      const result = await fn();
      await this.finish(id, 'done', result);
      this.logger.log(`${id}: ${JSON.stringify(result)}`);
    } catch (err: any) {
      await this.finish(id, 'failed', err?.message ?? String(err));
      this.logger.error(`${id} failed: ${err?.message}`);
    }
  }

  private async run() {
    await this.job('plans-v2', () => this.plans());
    await this.job('static-pages-v1', () => this.staticPages());
    await this.job('plans-v3', () => this.plansV3());
    await this.job('plans-v4-profile', () => this.plansProfile());
    await this.job('static-pages-v2', () => this.staticPagesV2());
    await this.job('city-content-v1', () => this.cityContent());
  }

  /**
   * Pages that do not exist are created; pages nobody has edited since they
   * were created (updatedAt equals createdAt) get the new wording. A page an
   * admin has changed is never touched.
   */
  private async staticPagesV2() {
    const created: string[] = [];
    const refreshed: string[] = [];
    for (const page of STATIC_PAGES) {
      const existing: any = await this.pages.findOne({ slug: page.slug }).lean().exec();
      if (!existing) {
        await this.pages.create({ ...page, status: 'PUBLISHED' });
        created.push(page.slug);
        continue;
      }
      const untouched = existing.createdAt && existing.updatedAt && Math.abs(new Date(existing.updatedAt).getTime() - new Date(existing.createdAt).getTime()) < 5_000;
      if (untouched) {
        const now = new Date();
        // Straight to the collection, so createdAt and updatedAt stay equal ("never edited").
        await this.pages.collection.updateOne({ _id: existing._id }, { $set: { ...page, status: 'PUBLISHED', createdAt: now, updatedAt: now } });
        refreshed.push(page.slug);
      }
    }
    const slugs = [...created, ...refreshed];
    void this.revalidate.revalidate({ tags: ['pages', ...slugs.map((s) => `page:slug:${s}`)], paths: slugs.map((s) => `/${s}`) });
    return { created, refreshed };
  }

  /** The text under each city's hotel list — written only where the city has none. */
  private async cityContent() {
    const slug = (s: string) => String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const col = this.connection.collection('cities');
    const cities = await col.find({}, { projection: { name: 1, description: 1 } }).toArray();
    const linkable = new Set(cities.map((c: any) => slug(c.name)));
    const filled: string[] = [];
    for (const c of cities as any[]) {
      if (String(c.description ?? '').replace(/<[^>]+>/g, '').trim()) continue;
      const html = cityHtml(c.name, slug(c.name), linkable);
      if (!html) continue;
      await col.updateOne({ _id: c._id }, { $set: { description: html, updatedAt: new Date() } });
      filled.push(c.name);
    }
    void this.revalidate.revalidate({ tags: ['cities'], paths: ['/hotels', ...filled.map((n) => `/hotels/${slug(n)}`)] });
    return { filled };
  }

  /** The profile page as a plan benefit: on for the paid plans, off for Free — only where nobody has set it yet. */
  private async plansProfile() {
    const set: string[] = [];
    for (const pkg of await this.packages.find({ profilePage: { $exists: false } }).exec()) {
      (pkg as any).profilePage = Number((pkg as any).price ?? 0) > 0;
      await pkg.save();
      set.push(`${pkg.name}: ${(pkg as any).profilePage ? 'on' : 'off'}`);
    }
    void this.revalidate.revalidate({ tags: ['packages', 'agents'], paths: ['/', '/packages'] });
    return { set };
  }

  private async plansV3() {
    const AT_LEAST: Record<string, { teamMembers: number; propertyLimit: number; featuredListings: number }> = {
      agency: { teamMembers: 3, propertyLimit: 80, featuredListings: 15 },
      'agency plus': { teamMembers: 10, propertyLimit: 200, featuredListings: 40 },
    };
    const updated: string[] = [];
    for (const pkg of await this.packages.find().exec()) {
      const key = String(pkg.name).trim().toLowerCase();
      const p: any = pkg;
      const target = AT_LEAST[key];
      if (target) {
        for (const [k, v] of Object.entries(target)) p[k] = Math.max(Number(p[k] ?? 0), v);
        // The built-in wording only — an admin's own description stays.
        if (key === 'agency' && p.description === 'For established agencies that want to stand out.') p.description = 'For established agencies with a few agents.';
        if (key === 'agency plus' && p.description === 'For agencies with a team of agents.') p.description = 'For bigger agencies with a team of agents.';
        await pkg.save();
        updated.push(pkg.name);
      } else if ((key === 'free' || Number(p.price ?? 0) <= 0) && /no expiry/i.test(String(p.description ?? ''))) {
        p.description = 'Start listing today — no card needed. Your listing stays live for a month; renew it for free.';
        await pkg.save();
        updated.push(pkg.name);
      }
    }
    void this.revalidate.revalidate({ tags: ['packages'], paths: ['/', '/packages'] });
    return { updated };
  }

  private async plans() {
    const all = await this.packages.find().exec();
    const updated: string[] = [];
    for (const pkg of all) {
      const benefits = PLAN_BENEFITS[String(pkg.name).trim().toLowerCase()];
      if (!benefits) continue;
      Object.assign(pkg, benefits.perks, { features: benefits.features });
      if (benefits.description) pkg.description = benefits.description;
      await pkg.save();
      updated.push(pkg.name);
    }
    void this.revalidate.revalidate({ tags: ['packages'], paths: ['/', '/packages'] });
    return { updated };
  }

  private async staticPages() {
    const created: string[] = [];
    for (const page of STATIC_PAGES) {
      if (await this.pages.exists({ slug: page.slug })) continue;
      await this.pages.create({ ...page, status: 'PUBLISHED' });
      created.push(page.slug);
    }
    void this.revalidate.revalidate({ tags: ['pages', ...created.map((s) => `page:slug:${s}`)], paths: created.map((s) => `/${s}`) });
    return { created };
  }
}

