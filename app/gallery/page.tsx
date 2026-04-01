export const dynamic = 'force-dynamic';

import AnimatedContent from "@/components/ui/effects/animated-content"
import GalleryMasonry from "@/components/GalleryMasonry"
import CTASection from "@/components/CTASection"

export default function GalleryPage() {
  return (
    <main className="bg-background text-foreground pt-24">
      <AnimatedContent>
        <section className="py-20 max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-7xl italic text-primary">Gallery</h1>
        </section>
      </AnimatedContent>
      <AnimatedContent>
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-8">
            <GalleryMasonry />
          </div>
        </section>
      </AnimatedContent>
      <AnimatedContent>
        <section className="py-20 max-w-7xl mx-auto px-8">
          <CTASection />
        </section>
      </AnimatedContent>
    </main>
  )
}
