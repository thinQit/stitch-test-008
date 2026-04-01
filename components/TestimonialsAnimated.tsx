"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedContent } from "@/components/ui/effects/animated-content";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline: string;
  subheadline?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export function TestimonialsAnimated({
  headline = "A Choreographed Experience",
  subheadline = "What critics and guests are saying about Osteria Notte.",
  testimonials = [
    {
      quote: "The black truffle tagliatelle is perhaps the finest plate of pasta I have tasted in twenty years of covering Rome's dining scene.",
      name: "Gourmet Traveller",
      designation: "October 2023",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577358/site-images/team-people/1181401.jpg",
    },
    {
      quote: "A masterclass in nocturnal atmosphere. Osteria Notte doesn't just serve food; it orchestrates a mood that lingers long after the bill.",
      name: "Elena Moretti",
      designation: "Cultural Critic",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577370/site-images/team-people/10375912.jpg",
    },
    {
      quote: "Cinematic, mysterious, and delicious. The Wagyu carpaccio with the local olive oil was a revelation of simplicity and quality.",
      name: "Vogue Italia",
      designation: "December 2023",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577370/site-images/team-people/1181405.jpg",
    },
  ],
  autoplay = true,
}: TestimonialsAnimatedProps) {
  var [current, setCurrent] = useState(0);

  useEffect(function() {
    if (!autoplay) return;
    var timer = setInterval(function() {
      setCurrent(function(c) { return (c + 1) % testimonials.length; });
    }, 5000);
    return function() { clearInterval(timer); };
  }, [autoplay, testimonials.length]);

  var t = testimonials[current];

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <AnimatedContent animation="fadeUp">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl italic tracking-tight text-foreground md:text-4xl">{headline}</h2>
            {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
          </div>
        </AnimatedContent>
        <div className="mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="mx-auto mb-6 h-16 w-16 overflow-hidden rounded-full ring-2 ring-[#deaa58]/40">
                <img src={t.src} alt={t.name} className="h-full w-full object-cover" />
              </div>
              <blockquote className="text-lg md:text-xl italic text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-4">
                <p className="font-semibold text-[#deaa58]">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.designation}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map(function(_, i) {
              return (
                <button
                  key={i}
                  onClick={function() { setCurrent(i); }}
                  className={"h-2 rounded-full transition-all " + (i === current ? "w-8 bg-[#deaa58]" : "w-2 bg-muted-foreground/30")}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsAnimated;
