"use client";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { BlurText } from "@/components/ui/text/blur-text";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroAuroraProps {
  badge?: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  auroraColors?: string[];
}

export function HeroAurora({
  badge = "OSTERIA NOTTE",
  headline = "The Art of Roman Night",
  subheadline = "A nocturnal symphony of modern Italian cuisine, where tradition meets the avant-garde under the soft glow of Rome's midnight sky.",
  primaryCta = { label: "Book your Table", href: "#reservations" },
  secondaryCta = { label: "Explore Menu", href: "#menu" },
  auroraColors = ["#deaa58", "#5d4213", "#ffc290", "#99907c", "#e5e2e1"],
}: HeroAuroraProps) {
  return (
    <AuroraBackground auroraColors={auroraColors} className="bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="relative flex flex-col gap-4 items-center justify-center px-4 py-24 md:py-36"
      >
        <span className="mb-2 inline-block rounded-full border-0 bg-card/60 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-[#deaa58] tracking-[0.2em] uppercase">
          {badge}
        </span>
        <BlurText
          text={headline}
          className="text-4xl font-bold text-center tracking-tight text-[#deaa58] sm:text-5xl md:text-7xl lg:text-8xl max-w-5xl italic"
        />
        <p className="mt-4 max-w-2xl text-center text-lg text-muted-foreground md:text-xl">
          {subheadline}
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="px-8 py-6 text-lg text-[#442c00] bg-[linear-gradient(135deg,#fcc571,#deaa58)] hover:opacity-90"
            asChild
          >
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>
          {secondaryCta && (
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-[#99907c]/40 bg-background/40 text-foreground hover:bg-card"
              asChild
            >
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </motion.div>
    </AuroraBackground>
  );
}

export default HeroAurora;
