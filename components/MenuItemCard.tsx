'use client'

import { Card } from '@/components/ui/card'
import { FadeContent } from '@/components/ui/effects/fade-content'
import { cn } from '@/lib/utils'

interface MenuItemCardProps {
  name?: string
  description?: string
  price?: string
  dietary?: string[]
}

export default function MenuItemCard({
  name = 'Tonnarelli Cacio e Pepe',
  description = 'Roman pecorino, black pepper bloom, hand-rolled pasta finished in brass pan.',
  price = '€24',
  dietary = ['Vegetarian'],
}: Partial<MenuItemCardProps>) {
  return (
    <FadeContent>
      <Card className="group rounded-xl bg-card/95 p-5 transition hover:shadow-[0_0_0_1px_rgba(222,170,88,0.35),0_20px_50px_rgba(0,0,0,0.55)]">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl text-foreground">{name}</h3>
          <span className="text-primary">{price}</span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {dietary.map((chip) => (
            <span key={chip} className={cn('rounded-full bg-muted px-3 py-1 text-xs text-foreground/85')}>
              {chip}
            </span>
          ))}
        </div>
      </Card>
    </FadeContent>
  )
}
