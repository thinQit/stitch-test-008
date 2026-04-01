export const dynamic = 'force-dynamic';

import AnimatedContent from "@/components/ui/effects/animated-content"
import { Card } from "@/components/ui/card"
import CTASection from "@/components/CTASection"

export default function PrivateDiningPage() {
  return (
    <main className="bg-background text-foreground pt-24">
      <AnimatedContent>
        <section className="py-20 max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-7xl italic text-primary">Private Dining</h1>
        </section>
      </AnimatedContent>
      <AnimatedContent>
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-8">
            <Card className="p-6 bg-card">
              <h3 className="text-2xl mb-2">The Notte Room</h3>
              <p className="text-muted-foreground">From $1,800 minimum spend</p>
            </Card>
            <Card className="p-6 bg-card">
              <h3 className="text-2xl mb-2">Chef&apos;s Table</h3>
              <p className="text-muted-foreground">$125 per person</p>
            </Card>
            <Card className="p-6 bg-card">
              <h3 className="text-2xl mb-2">Full Buyout</h3>
              <p className="text-muted-foreground">From $12,000 minimum spend</p>
            </Card>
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
