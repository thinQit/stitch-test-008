'use client'

import { ReactNode } from 'react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface SectionProps {
  id?: string
  className?: string
  children?: ReactNode
  muted?: boolean
}

export default function Section({
  id = '',
  className = '',
  children = null,
  muted = false,
}: Partial<SectionProps>) {
  return (
    <section id={id} className={cn('py-20 md:py-28', muted ? 'bg-muted/40' : 'bg-background', className)}>
      <AnimatedContent>
        <div className="mx-auto max-w-7xl px-4 md:px-6">{children}</div>
      </AnimatedContent>
    </section>
  )
}
