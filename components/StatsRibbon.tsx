"use client";
import React from "react";
import { CountUp } from "@/components/ui/text/count-up";
import { AnimatedContent } from "@/components/ui/effects/animated-content";

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

interface StatsRibbonProps {
  stats: Stat[];
  headline?: string;
}

export function StatsRibbon({
  headline = "A Choreographed Experience",
  stats = [
    { value: 30, suffix: "+", label: "Years of Culinary Mastery" },
    { value: 3, label: "Decades in Michelin Kitchens" },
    { value: 2023, label: "Featured by Gourmet Traveller" },
    { value: 15, label: "Minutes Reservation Hold Time" },
  ],
}: StatsRibbonProps) {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <AnimatedContent animation="fadeUp">
          <h2 className="mb-12 text-center text-3xl italic tracking-tight md:text-4xl text-foreground">{headline}</h2>
        </AnimatedContent>
        <div className={"grid gap-8 text-center " + (stats.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-4")}>
          {stats.map(function(stat, i) {
            return (
              <AnimatedContent key={i} animation="fadeUp" delay={i * 0.15}>
                <div className="flex flex-col items-center">
                  <span className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-[#deaa58]">
                    <CountUp target={stat.value} prefix={stat.prefix || ""} suffix={stat.suffix || ""} duration={2.5} />
                  </span>
                  <span className="mt-2 text-sm font-medium text-muted-foreground md:text-base">{stat.label}</span>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StatsRibbon;
