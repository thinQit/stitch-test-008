'use client'

import { Check } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface CTASectionProps {
  title?: string
  description?: string
  bullets?: string[]
}

export default function CTASection({
  title = 'Book the Night, Taste the Story',
  description = 'Limited seating each evening. Reserve now for the full Osteria Notte experience.',
  bullets = ['Chef tasting available', 'Late-night cellar pairings', 'Private table requests'],
}: Partial<CTASectionProps>) {
  return (
    <section className="py-20 md:py-28">
      <AnimatedContent>
        <div className="mx-auto max-w-7xl rounded-2xl bg-[radial-gradient(circle_at_20%_20%,rgba(222,170,88,0.28),rgba(19,19,19,1)_45%)] p-8 md:p-12">
          <h2 className="font-serif text-4xl text-foreground md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="bg-primary text-primary-foreground">Reserve Table</Button>
            <Button variant="outline" className="border-primary/50 bg-background/40 text-foreground">View Menu</Button>
          </div>
          <div className="mt-6 grid gap-2 md:grid-cols-3">
            {bullets.map((bullet) => (
              <p key={bullet} className="flex items-center gap-2 text-sm text-foreground/85"><Check size={15} className="text-primary" />{bullet}</p>
            ))}
          </div>
        </div>
      </AnimatedContent>
    </section>
  )
}
