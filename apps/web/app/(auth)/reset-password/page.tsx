'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { AuthHeader } from '@/components/auth/auth-header'
import api from '@/lib/api'

const input =
  'h-[50px] w-full rounded-2xl border border-neutral-300 bg-white px-3.5 pr-12 text-[17px] text-ink outline-none transition placeholder:text-neutral-400 focus:border-ink focus:ring-1 focus:ring-ink disabled:opacity-60'

/** Lands from the emailed link (?token=) and sets the new password. */
function ResetForm() {
  const sp = useSearchParams()
  const router = useRouter()
  const token = sp.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [dead, setDead] = useState(!/^[a-f0-9]{64}$/.test(token))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    if (password.length < 6) return setErr('Use at least 6 characters.')
    if (password !== confirm) return setErr('The two passwords do not match.')
    setBusy(true)
    try {
      const { data } = await api.post('/auth/reset-password', { token, password })
      router.replace(`/login?reset=1&email=${encodeURIComponent(data?.email ?? '')}`)
    } catch (error: any) {
      const m = error?.response?.data?.message
      if (typeof m === 'string' && /expired|not valid|used/i.test(m)) setDead(true)
      setErr(typeof m === 'string' ? m : 'Something went wrong. Try again.')
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f5fc]">
      <AuthHeader closeHref="/login" />
      <main className="mx-auto w-full max-w-[460px] px-4 pb-16 pt-4 md:mt-6 md:rounded-[32px] md:bg-white md:p-9 md:ring-1 md:ring-[color:var(--border)]">
        {dead ? (
          <>
            <h1 className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-ink">This link has expired</h1>
            <p className="mt-2 text-[16px] leading-relaxed text-neutral-600">Reset links work once, for one hour. Ask for a new one and use the latest email.</p>
            <Link href="/forgot-password" className="mt-6 flex h-[52px] w-full items-center justify-center rounded-full bg-primary text-[17px] font-semibold text-primary-foreground">Send me a new link</Link>
          </>
        ) : (
          <>
            <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.025em] text-ink">Choose a new password</h1>
            <p className="mt-1.5 text-[16px] text-neutral-500">At least 6 characters. You will sign in with it next.</p>
            <form onSubmit={submit} className="mt-6 space-y-3" noValidate>
              <label className="block">
                <span className="mb-1 block text-[14px] font-medium text-neutral-600">New password</span>
                <div className="relative">
                  <input className={input} type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" autoFocus disabled={busy} />
                  <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-neutral-500">
                    {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </label>
              <label className="block">
                <span className="mb-1 block text-[14px] font-medium text-neutral-600">Type it again</span>
                <input className={input} type={show ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" disabled={busy} />
              </label>
              {err && <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-[15px] text-red-700">{err}</p>}
              <button type="submit" disabled={busy} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary text-[17px] font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-70">
                {busy && <Loader2 className="h-5 w-5 animate-spin" />} Save new password
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f5fc]" />}>
      <ResetForm />
    </Suspense>
  )
}
