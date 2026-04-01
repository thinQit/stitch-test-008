"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxFeatureSectionProps {
  headline: string;
  description: string;
  imageUrl: string;
  imageOnRight?: boolean;
  features?: { icon: string; title: string; description: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function ParallaxFeatureSection({
  headline = "Chef Lorenzo Valenti",
  description = "Raised in the heart of Rome, Lorenzo brings the soul of the eternal city to every dish. Osteria Notte is his nocturnal love letter to Italian gastronomy—refined, daring, and deeply personal.",
  imageUrl = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg",
  imageOnRight = false,
  features = [
    { icon: "🍝", title: "Tartufo Nero Tagliatelle", description: "Hand-rolled egg pasta, Parmigiano Reggiano, seasonal black truffle." },
    { icon: "🥩", title: "Carpaccio di Wagyu", description: "Japanese Wagyu, caper berries, lemon zest pearls, olive oil." },
    { icon: "🍫", title: "Notte Tiramisu", description: "Espresso sponge, mascarpone cloud, dark chocolate, 24k gold leaf." },
  ],
  ctaLabel = "Read The Full Story",
  ctaHref = "#story",
}: ParallaxFeatureSectionProps) {
  var ref = useRef<HTMLDivElement>(null);
  var { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  var imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  var textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  var imageCol = (
    <motion.div style={{ y: imageY }} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
      <img src={imageUrl} alt={headline} className="h-full w-full object-cover" />
    </motion.div>
  );

  var textCol = (
    <motion.div style={{ y: textY }} className="flex flex-col justify-center">
      <p className="text-xs uppercase tracking-[0.3em] text-[#deaa58] mb-4">The Conductor</p>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground italic">{headline}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      <div className="mt-8 grid gap-4">
        {features.map(function(f, i) {
          return (
            <div key={i} className="flex gap-4">
              <span className="text-2xl">{f.icon}</span>
              <div>
                <h3 className="font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-8">
        <a href={ctaHref} className="inline-flex items-center rounded-lg bg-transparent px-0 py-3 font-medium text-[#deaa58] hover:text-[#ffc290] transition-colors uppercase tracking-[0.2em] text-sm">
          {ctaLabel}
        </a>
      </div>
    </motion.div>
  );

  return (
    <section ref={ref} className="py-20 md:py-28 overflow-hidden bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className={"grid items-center gap-12 md:gap-16 md:grid-cols-2 " + (imageOnRight ? "" : "md:[direction:rtl] md:[&>*]:[direction:ltr]")}>
          {imageOnRight ? <>{textCol}{imageCol}</> : <>{imageCol}{textCol}</>}
        </div>
      </div>
    </section>
  );
}

export default ParallaxFeatureSection;
