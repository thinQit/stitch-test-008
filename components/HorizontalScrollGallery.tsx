"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface GalleryItem {
  imageUrl: string;
  title: string;
  description?: string;
  href?: string;
}

interface HorizontalScrollGalleryProps {
  headline?: string;
  items: GalleryItem[];
}

export function HorizontalScrollGallery({
  headline = "Gallery",
  items = [
    { imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg", title: "Signature Cocktails", description: "Orange zest, crystal clarity, midnight mood." },
    { imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577071/site-images/restaurant/10918163.jpg", title: "Wine Cellar", description: "Curated bottles resting in warm backlight." },
    { imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577080/site-images/restaurant/12331540.jpg", title: "Elegant Setting", description: "A table choreographed for the night." },
    { imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577097/site-images/restaurant/11775401.jpg", title: "Dining Hall", description: "Intimate seating and cinematic shadows." },
  ],
}: HorizontalScrollGalleryProps) {
  var containerRef = useRef<HTMLDivElement>(null);
  var { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  var x = useTransform(scrollYProgress, [0, 1], ["1%", "-" + (items.length * 25 - 25) + "%"]);

  return (
    <section ref={containerRef} style={{ height: items.length * 60 + "vh" }} className="relative bg-card">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl italic tracking-tight text-foreground md:text-5xl">{headline}</h2>
          <motion.div style={{ x: x }} className="flex gap-6">
            {items.map(function(item, i) {
              return (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="min-w-[350px] md:min-w-[450px] lg:min-w-[550px] shrink-0">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-[#e5e2e1]">
                      <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
                      {item.description && <p className="mt-2 text-sm text-[#e5e2e1]/80">{item.description}</p>}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HorizontalScrollGallery;
