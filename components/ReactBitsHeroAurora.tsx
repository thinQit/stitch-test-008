'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { AuroraBackground } from '@/components/ui/backgrounds/aurora-background'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { SplitText } from '@/components/ui/text/split-text'
import { BlurText } from '@/components/ui/text/blur-text'
import { Button } from '@/components/ui/button'

interface ReactBitsHeroAuroraProps {
  badge?: string
  title?: string
  subtitle?: string
  imageSrc?: string
  highlights?: string[]
}

export default function ReactBitsHeroAurora({
  badge = 'Roman Nights • Since 1998',
  title = 'Cinematic Italian Dining, After Dark',
  subtitle = 'At Osteria Notte, every course is choreographed in amber light—woodfire antipasti, handmade pasta, and velvet reds poured slow.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg',
  highlights = ['Handmade Pasta Daily', 'Cellar of 300+ Italian Labels', 'Late Night Tasting Experience'],
}: Partial<ReactBitsHeroAuroraProps>) {
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 800], [0, 120])

  return (
    <section className="relative min-h-screen overflow-hidden bg-background pt-28">
      <AuroraBackground className="absolute inset-0 opacity-60" />
      <motion.div style={{ y: drift }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(222,170,88,0.26),transparent_40%),radial-gradient(circle_at_80%_35%,rgba(114,47,55,0.20),transparent_45%)]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.82)_100%)]" />
      </motion.div>

      <AnimatedContent>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 pb-24 md:px-6">
          <span className="rounded-full bg-primary/20 px-4 py-1 text-xs uppercase tracking-[0.2em] text-primary">{badge}</span>
          <SplitText text={title} className="max-w-4xl font-serif text-4xl leading-tight text-foreground md:text-6xl" />
          <BlurText text={subtitle} className="max-w-2xl text-base text-muted-foreground md:text-lg" />
          <div className="flex flex-wrap gap-3">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Reserve Table</Button>
            <Button variant="outline" className="border-primary/50 bg-background/40 text-foreground">Explore Menu</Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-4">
            {highlights.map((item) => (
              <span key={item} className="text-sm text-foreground/80">• {item}</span>
            ))}
          </div>
        </div>
      </AnimatedContent>
    </section>
  )
}
