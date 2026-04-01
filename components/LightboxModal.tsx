'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeContent } from '@/components/ui/effects/fade-content'

interface LightboxModalProps {
  open?: boolean
  images?: string[]
  index?: number
  captions?: string[]
  onClose?: () => void
  onPrev?: () => void
  onNext?: () => void
}

export default function LightboxModal({
  open = false,
  images = [],
  index = 0,
  captions = [],
  onClose = () => {},
  onPrev = () => {},
  onNext = () => {},
}: Partial<LightboxModalProps>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, onPrev, onNext])

  if (!open || images.length === 0) return null

  return (
    <FadeContent>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4">
        <button onClick={onClose} className="absolute right-4 top-4 text-foreground"><X /></button>
        <button onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground"><ChevronLeft /></button>
        <motion.div initial={{ opacity: 0.8, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-4xl">
          <Image src={images[index] || ''} alt={captions[index] || 'Lightbox image'} width={1400} height={900} unoptimized className="max-h-[80vh] w-auto rounded-lg object-contain" />
          <p className="mt-3 text-center text-sm text-foreground/85">{captions[index] || ''}</p>
        </motion.div>
        <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground"><ChevronRight /></button>
      </div>
    </FadeContent>
  )
}
