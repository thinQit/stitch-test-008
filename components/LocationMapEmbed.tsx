'use client'

import { MapPin, TrainFront, Clock3 } from 'lucide-react'
import { FadeContent } from '@/components/ui/effects/fade-content'
import { Button } from '@/components/ui/button'

interface LocationMapEmbedProps {
  address?: string
  embedSrc?: string
}

export default function LocationMapEmbed({
  address = 'Via della Luce 24, Trastevere, Roma',
  embedSrc = 'https://www.google.com/maps?q=Trastevere%20Rome&output=embed',
}: Partial<LocationMapEmbedProps>) {
  return (
    <FadeContent>
      <div className="grid gap-6 rounded-2xl bg-muted/40 p-5 md:grid-cols-2 md:p-8">
        <iframe src={embedSrc} className="h-[320px] w-full rounded-xl" loading="lazy" />
        <div>
          <h3 className="font-serif text-3xl text-foreground">Find Osteria Notte</h3>
          <p className="mt-4 flex gap-2 text-sm text-muted-foreground"><MapPin size={16} />{address}</p>
          <p className="mt-2 flex gap-2 text-sm text-muted-foreground"><Clock3 size={16} />Dinner nightly from 18:00</p>
          <p className="mt-2 flex gap-2 text-sm text-muted-foreground"><TrainFront size={16} />Tram 8 • Belli stop (4 min walk)</p>
          <Button className="mt-5 bg-primary text-primary-foreground">Get Directions</Button>
        </div>
      </div>
    </FadeContent>
  )
}
