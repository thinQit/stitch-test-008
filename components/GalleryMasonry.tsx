'use client'

import Image from 'next/image'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { motion } from 'framer-motion'

interface GalleryMasonryProps {
  images?: string[]
  captions?: string[]
  onOpen?: (index: number) => void
}

export default function GalleryMasonry({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577071/site-images/restaurant/10918163.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577097/site-images/restaurant/11775401.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577052/site-images/restaurant/12538355.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577092/site-images/restaurant/12387876.jpg',
  ],
  captions = ['Woodfire Evenings', 'Pasta Ritual', 'Amber Dining Room', 'Late Night Aperitivo'],
  onOpen = () => {},
}: Partial<GalleryMasonryProps>) {
  return (
    <AnimatedContent>
      <div className="columns-1 gap-4 space-y-4 md:columns-2">
        {images.map((src, i) => (
          <motion.button
            key={src + i}
            whileHover={{ scale: 1.01 }}
            onClick={() => onOpen(i)}
            className="group relative w-full overflow-hidden rounded-xl text-left"
          >
            <Image src={src} alt={captions[i] || 'Gallery image'} width={900} height={1200} unoptimized className="h-auto w-full transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <p className="text-sm text-foreground">{captions[i] || 'Osteria Notte'}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </AnimatedContent>
  )
}
