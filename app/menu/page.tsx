export const dynamic = 'force-dynamic';

import AnimatedContent from "@/components/ui/effects/animated-content"
import MenuTabs from "@/components/MenuTabs"
import CTASection from "@/components/CTASection"

export default function MenuPage() {
  return (
    <main className="bg-background text-foreground pt-24">
      <AnimatedContent>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-8">
            <h1 className="text-5xl md:text-7xl italic text-primary mb-6">The Menu</h1>
            <p className="text-muted-foreground max-w-2xl">Seasonal Roman classics, handmade pasta, and a cellar built for long nights.</p>
          </div>
        </section>
      </AnimatedContent>
      <AnimatedContent>
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-8">
            <MenuTabs />
          </div>
        </section>
      </AnimatedContent>
      <AnimatedContent>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-8">
            <CTASection />
          </div>
        </section>
      </AnimatedContent>
    </main>
  )
}
