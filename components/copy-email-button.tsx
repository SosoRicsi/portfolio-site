'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, X } from 'lucide-react'

type CopyState = 'idle' | 'copied' | 'error'

function legacyCopy(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const succeeded = document.execCommand('copy')
  document.body.removeChild(textarea)
  return succeeded
}

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function handleCopy() {
    let succeeded = false

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
        succeeded = true
      }
    } catch {
      succeeded = false
    }

    if (!succeeded) {
      try {
        succeeded = legacyCopy(email)
      } catch {
        succeeded = false
      }
    }

    setState(succeeded ? 'copied' : 'error')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2400)
  }

  const label = state === 'copied' ? 'Másolva' : state === 'error' ? 'Nem sikerült' : 'Email másolása'

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-copy-email
      className="inline-flex items-center gap-2.5 border border-foreground/20 bg-background px-4 py-3 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-foreground transition-colors duration-200 hover:border-foreground hover:bg-paper"
    >
      {state === 'copied' ? (
        <Check size={14} aria-hidden="true" className="text-verdigris" />
      ) : state === 'error' ? (
        <X size={14} aria-hidden="true" className="text-accent" />
      ) : (
        <Copy size={14} aria-hidden="true" className="text-accent" />
      )}
      <span aria-live="polite">{label}</span>
    </button>
  )
}
