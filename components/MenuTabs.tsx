'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface MenuTabsProps {
  tabs?: string[]
  onChange?: (tab: string) => void
}

export default function MenuTabs({
  tabs = ['Antipasti', 'Pasta', 'Secondi', 'Dolci'],
  onChange = () => {},
}: Partial<MenuTabsProps>) {
  const [active, setActive] = useState(tabs[0] || 'Antipasti')

  return (
    <AnimatedContent>
      <div role="tablist" aria-label="Menu categories" className="relative flex w-full flex-wrap gap-2 rounded-xl bg-card p-2">
        {tabs.map((tab) => {
          const isActive = tab === active
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActive(tab)
                onChange(tab)
              }}
              className={cn('relative rounded-lg px-5 py-2 text-sm transition', isActive ? 'text-primary-foreground' : 'text-foreground/80')}
            >
              {isActive && <motion.span layoutId="menu-tab-pill" className="absolute inset-0 rounded-lg bg-primary" />}
              <span className="relative z-10">{tab}</span>
            </button>
          )
        })}
      </div>
    </AnimatedContent>
  )
}
