'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { SplitText } from '@/components/ui/text/split-text'

interface ChefStorySplitProps {
  imageSrc?: string
  chefName?: string
  story?: string
  quote?: string
}

export default function ChefStorySplit({
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg',
  chefName = 'Chef Matteo Bellini',
  story = 'Raised between Testaccio markets and his grandmother’s Sunday table, Matteo composes dishes that honor Roman memory with a modern nocturnal elegance.',
  quote = '“At midnight, flavor speaks softer—so every detail must be louder.”',
}: Partial<ChefStorySplitProps>) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <AnimatedContent>
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y }} className="relative h-[460px] overflow-hidden rounded-2xl">
          <Image src={imageSrc} alt={chefName} fill unoptimized className="object-cover" />
        </motion.div>
        <div>
          <SplitText text={chefName} className="font-serif text-4xl text-foreground" />
          <p className="mt-5 text-base text-muted-foreground">{story}</p>
          <blockquote className="mt-6 border-l-2 border-primary pl-5 font-serif text-xl italic text-primary/90">
            {quote}
          </blockquote>
        </div>
      </div>
    </AnimatedContent>
  )
}
