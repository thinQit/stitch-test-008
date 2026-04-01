'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface Testimonial {
  quote: string
  author: string
  source: string
  rating: number
}

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[]
}

export default function TestimonialsCarousel({
  testimonials = [
    { quote: 'A velvet-draped dining room, flawless cacio e pepe, and service that reads the table perfectly.', author: 'Elena R.', source: 'Google', rating: 5 },
    { quote: 'The tasting menu felt like cinema—each plate had timing, texture, and surprise.', author: 'Marco L.', source: 'TheFork', rating: 5 },
    { quote: 'Best late-night Roman dinner in the city. The wine pairing is essential.', author: 'Giulia T.', source: 'Tripadvisor', rating: 5 },
  ],
}: Partial<TestimonialsCarouselProps>) {
  const [idx, setIdx] = useState(0)
  const item = testimonials[idx] || testimonials[0]

  return (
    <AnimatedContent>
      <div className="relative overflow-hidden rounded-2xl bg-card p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(222,170,88,0.22),transparent_45%)]" />
        <motion.div key={idx} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
          <div className="mb-4 flex gap-1 text-primary">{Array.from({ length: item.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
          <p className="max-w-3xl font-serif text-2xl text-foreground">“{item.quote}”</p>
          <p className="mt-4 text-sm text-muted-foreground">{item.author} • {item.source}</p>
        </motion.div>
        <div className="relative z-10 mt-6 flex gap-2">
          <Button variant="outline" onClick={() => setIdx((v) => (v - 1 + testimonials.length) % testimonials.length)}>Prev</Button>
          <Button onClick={() => setIdx((v) => (v + 1) % testimonials.length)} className="bg-primary text-primary-foreground">Next</Button>
        </div>
      </div>
    </AnimatedContent>
  )
}
