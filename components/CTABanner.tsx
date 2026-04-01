"use client";

import { Button } from '@/components/ui/button';

interface CTABannerProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function CTABanner({
  headline = "Join Us Tonight",
  description = "Secure your reservation for an evening of Roman elegance and modern Italian artistry.",
  ctaLabel = "Confirm Reservation",
  ctaHref = "#reservations",
  secondaryCtaLabel = "View Full Menu",
  secondaryCtaHref = "#menu",
}: CTABannerProps) {
  return (
    <section className="bg-[linear-gradient(135deg,#fcc571,#deaa58)] py-16 md:py-20">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-[#442c00] md:text-4xl italic">{headline}</h2>
        {description && <p className="mt-4 text-lg text-[#442c00]/85">{description}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="secondary" className="px-8 bg-[#5d4213] text-[#e5e2e1] hover:bg-[#5d4213]/90" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button size="lg" variant="outline" className="border-0 bg-[#442c00]/10 text-[#442c00] hover:bg-[#442c00]/20 px-8" asChild>
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CTABanner;
