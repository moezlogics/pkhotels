 //import Navbar from '@/components/NavBar';
import { INDEX, ogImage } from '@/lib/seo/robots';
import BlogGrid from '@/components/BlogGrid';  // ← BlogSection ki jagah BlogGrid
//import Footer from '@/components/Footer';

export const metadata = {
  title: "Pakistan Travel Blog — Hotel Guides & Trip Tips",
  description: "Travel guides for Pakistan: where to stay in Lahore, Islamabad, Murree, Karachi and the north, hotel tips, best areas, prices and things to do.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Pakistan Travel Blog — Hotel Guides & Trip Tips", url: "/blog", images: [ogImage("Pakistan travel blog", "Where to stay, what it costs and what to see")] },
  robots: INDEX,
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      
      {/* Blog Page Header */}
      <div className="pt-8 pb-8 bg-neutral-50 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Pakistan Travel Blog
          </h1>
          <p className="text-lg text-muted-foreground">
            Where to stay, what rooms cost and what to see — city guides, hotel tips and trip plans for travelling around Pakistan.
          </p>
        </div>
      </div>
      
      <BlogGrid />   
      
    </div>
  );
}