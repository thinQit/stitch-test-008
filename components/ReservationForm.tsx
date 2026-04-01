'use client';

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

const TIME_OPTIONS = [
  "5:00pm","5:30pm","6:00pm","6:30pm","7:00pm","7:30pm",
  "8:00pm","8:30pm","9:00pm","9:30pm","10:00pm"
];
const PARTY_SIZE_OPTIONS = [
  "1","2","3","4","5","6","7","8+"
];

interface ReservationFormProps {
  heading?: string
}

export default function ReservationForm({ heading = 'Reserve Your Evening' }: Partial<ReservationFormProps>) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <AnimatedContent>
      <form
        className="space-y-4 rounded-2xl bg-card p-6"
        onSubmit={async (e) => {
          e.preventDefault()
          setError(null)
          setSuccess(false)
          setLoading(true)
          const data = new FormData(e.currentTarget)
          const payload: Record<string, any> = {}
          for (const [key, value] of data.entries()) {
            payload[key] = value
          }
          try {
            const res = await fetch('/api/reservations', {
              method: 'POST',
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            if (!res.ok) {
              const err = await res.json();
              setError(err?.error || "Your reservation request could not be sent.");
            } else {
              setSuccess(true);
              e.currentTarget.reset();
            }
          } catch (er: any) {
            setError(er?.message || "Network/server error. Try again shortly.");
          }
          setLoading(false)
        }}
      >
        <h3 className="font-serif text-3xl text-foreground">{heading}</h3>
        <Input name="name" placeholder="Full name" required />
        <Input name="email" type="email" placeholder="Email" required />
        <Input name="phone" type="tel" placeholder="Phone" required />
        <div className="grid gap-3 md:grid-cols-3">
          <Input name="date" type="date" required />
          <select name="time" required className="rounded-lg border border-border bg-background px-3 py-2 text-foreground">
            <option value="">Time</option>
            {TIME_OPTIONS.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select name="partySize" required className="rounded-lg border border-border bg-background px-3 py-2 text-foreground">
            <option value="">Party Size</option>
            {PARTY_SIZE_OPTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <Input name="notes" placeholder="Notes (allergies, celebration, seating preference)" />
        <Button disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          {loading ? 'Sending Request...' : 'Send Reservation Request'}
        </Button>
        {success && (
          <div className="mt-2 rounded-lg bg-primary/20 px-4 py-2 text-primary">
            Thank you! Your reservation request was received. Our host team will confirm by email soon.
          </div>
        )}
        {error && (
          <div className="mt-2 rounded-lg bg-destructive/20 px-4 py-2 text-destructive">
            {error}
          </div>
        )}
      </form>
    </AnimatedContent>
  )
}
