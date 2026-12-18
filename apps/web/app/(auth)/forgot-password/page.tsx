'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Loader2, MailCheck } from 'lucide-react'
import { AuthHeader } from '@/components/auth/auth-header'
import { GoogleButton } from '@/components/auth/google-button'
import api from '@/lib/api'

const input =
  'h-[50px] w-full rounded-2xl border border-neutral-300 bg-white px-3.5 text-[17px] text-ink outline-none transition placeholder:text-neutral-400 focus:border-ink focus:ring-1 focus:ring-ink disabled:opacity-60'

/**
 * "Forgot password". With SMTP set up it emails a one-hour link; without it,
 * it says so plainly and offers Google sign-in and the contact page instead
 * of a form that would never deliver anything.
 */
function ForgotForm() {
  const sp = useSearchParams()
  const [email, setEmail] = useState(sp.get('email') ?? '')
  const [emailReset, setEmailReset] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [err, setErr] = useState('')
  const [wait, setWait] = useState(0)

  useEffect(() => {
    api.get('/auth/providers').then((r) => setEmailReset(Boolean(r.data?.emailReset))).catch(() => setEmailReset(false))
  }, [])

  useEffect(() => {
    if (wait <= 0) return
    const t = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(t)
  }, [wait])

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setErr('')
    const clean = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return setErr('Enter the email address you signed up with.')
    setBusy(true)
    try {
      await api.post('/auth/forgot-password', { email: clean })
      setSentTo(clean)
      setWait(60)
    } catch (error: any) {
      const m = error?.response?.data?.message
      setErr(error?.response?.status === 429 ? 'Too many tries. Wait a few minutes and try again.' : typeof m === 'string' ? m : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f5fc]">
      <AuthHeader closeHref="/login" />
      <main className="mx-auto w-full max-w-[460px] px-4 pb-16 pt-4 md:mt-6 md:rounded-[32px] md:bg-white md:p-9 md:ring-1 md:ring-[color:var(--border)]">
        {sentTo ? (
          <>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-highlight text-ink"><MailCheck className="h-7 w-7" /></span>
            <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-ink">Check your email</h1>
            <p className="mt-2 text-[16px] leading-relaxed text-neutral-600">
              If <span className="font-semibold text-ink">{sentTo}</span> has a PakHotels account, a link to choose a new password is on its way. It works for one hour.
            </p>
            <p className="mt-3 text-[15px] text-neutral-500">Nothing after a few minutes? Look in Spam or Promotions.</p>
            <button type="button" onClick={() => submit()} disabled={busy || wait > 0} className="mt-6 flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white text-[17px] font-semibold text-ink ring-1 ring-[color:var(--border)] transition active:scale-[0.98] disabled:opacity-60">
              {busy && <Loader2 className="h-5 w-5 animate-spin" />}
              {wait > 0 ? `Send again in ${wait}s` : 'Send the link again'}
            </button>
            <button type="button" onClick={() => { setSentTo(''); setWait(0) }} className="mt-3 w-full text-center text-[15px] text-neutral-600 underline">Use a different email</button>
          </>
        ) : (
          <>
            <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.025em] text-ink">Forgot your password?</h1>
            {emailReset === null ? (
              <div className="mt-8 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-neutral-400" /></div>
            ) : emailReset ? (
              <>
                <p className="mt-1.5 text-[16px] text-neutral-500">Enter your email and we will send you a link to choose a new one.</p>
                <form onSubmit={submit} className="mt-6 space-y-3" noValidate>
                  <label className="block">
                    <span className="mb-1 block text-[14px] font-medium text-neutral-600">Email</span>
                    <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoFocus disabled={busy} />
                  </label>
                  {err && <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-[15px] text-red-700">{err}</p>}
                  <button type="submit" disabled={busy} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary text-[17px] font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-70">
                    {busy && <Loader2 className="h-5 w-5 animate-spin" />} Email me a link
                  </button>
                </form>
              </>
            ) : (
              <>
                <p className="mt-1.5 text-[16px] leading-relaxed text-neutral-500">
                  If you signed up with Google, just continue with Google. Otherwise send us a message from your registered email or mobile and we will reset it for you.
                </p>
                <div className="mt-6 space-y-3">
                  <GoogleButton next="/trips" />
                  <Link href="/contact" className="flex h-[52px] w-full items-center justify-center rounded-full bg-primary text-[17px] font-semibold text-primary-foreground transition active:scale-[0.98]">
                    Contact us
                  </Link>
                </div>
              </>
            )}
            <p className="mt-6 text-[15px] text-neutral-600">
              Remembered it? <Link href="/login" className="font-semibold text-ink underline">Back to sign in</Link>
            </p>
          </>
        )}
      </main>
    </div>
  )
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f5fc]" />}>
      <ForgotForm />
    </Suspense>
  )
}
