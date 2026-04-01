'use client'

import { SpotlightCard } from '@/components/ui/effects/spotlight-card'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface ReservationExperienceCardProps {
  title?: string
  price?: string
  description?: string
  finePrint?: string
}

export default function ReservationExperienceCard({
  title = 'Notte Degustazione',
  price = '€110 pp',
  description = 'Seven-course seasonal journey with optional wine pairing curated nightly.',
  finePrint = 'Available Tue–Sat. Entire table participation required.',
}: Partial<ReservationExperienceCardProps>) {
  return (
    <AnimatedContent>
      <SpotlightCard className="rounded-xl bg-card p-6">
        <h3 className="font-serif text-2xl text-primary">{title}</h3>
        <p className="mt-1 text-lg text-foreground">{price}</p>
        <p className="mt-4 text-sm text-muted-foreground">{description}</p>
        <p className="mt-4 text-xs uppercase tracking-wide text-foreground/60">{finePrint}</p>
      </SpotlightCard>
    </AnimatedContent>
  )
}
