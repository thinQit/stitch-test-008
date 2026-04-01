'use client'

import Link from 'next/link'
import { Instagram, Facebook, MapPin, Clock3, Phone } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface FooterProps {
  name?: string
  address?: string
  phone?: string
}

export default function Footer({
  name = 'Osteria Notte',
  address = 'Via della Luce 24, Trastevere, Roma',
  phone = '+39 06 1234 5678',
}: Partial<FooterProps>) {
  return (
    <footer className="bg-card py-16">
      <AnimatedContent>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-4 md:px-6">
          <div>
            <h3 className="font-serif text-2xl text-primary">{name}</h3>
            <p className="mt-3 text-sm text-muted-foreground">A midnight Roman table of fire, wine, and memory.</p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-foreground">Visit</h4>
            <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><MapPin size={16} className="mt-0.5" />{address}</p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground"><Phone size={16} className="mt-0.5" />{phone}</p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-foreground">Hours</h4>
            <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><Clock3 size={16} className="mt-0.5" />Mon–Thu 18:00–23:00</p>
            <p className="mt-2 text-sm text-muted-foreground">Fri–Sat 18:00–00:30</p>
            <p className="mt-1 text-sm text-muted-foreground">Sun 17:30–22:30</p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-foreground">Stay in the Loop</h4>
            <p className="mt-3 text-sm text-muted-foreground">New tasting menus, cellar nights, and chef events.</p>
            <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">Reserve Tonight</Button>
            <div className="mt-4 flex gap-3 text-muted-foreground">
              <Link href="#"><Instagram size={18} /></Link>
              <Link href="#"><Facebook size={18} /></Link>
            </div>
          </div>
        </div>
      </AnimatedContent>
    </footer>
  )
}
