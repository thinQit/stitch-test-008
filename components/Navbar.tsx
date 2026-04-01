'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  items?: NavItem[]
  activeHref?: string
}

export default function Navbar({
  logoText = 'Osteria Notte',
  items = [
    { label: 'Menu', href: '#menu' },
    { label: 'Chef Story', href: '#chef-story' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  activeHref = '#menu',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <AnimatedContent>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav className="mx-auto mt-4 flex w-[min(96%,1120px)] items-center justify-between rounded-2xl bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
          <Link href="#" className="font-serif text-xl text-foreground">
            {logoText}
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {items.map((item) => {
              const active = item.href === activeHref
              return (
                <Link key={item.href} href={item.href} className="group relative text-sm text-foreground/85 transition hover:text-foreground">
                  {item.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-[2px] bg-primary transition-all',
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    )}
                  />
                </Link>
              )
            })}
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Reserve</Button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="mx-auto mt-2 w-[min(96%,1120px)] rounded-2xl bg-card/95 p-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <Link key={item.href} href={item.href} className="text-foreground/90" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Button className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90">Reserve a Table</Button>
            </div>
          </motion.div>
        )}
      </header>
    </AnimatedContent>
  )
}
