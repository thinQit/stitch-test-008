export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora";
import Section from "@/components/Section";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import StatsRibbon from "@/components/StatsRibbon";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import HorizontalScrollGallery from "@/components/HorizontalScrollGallery";
import ReservationForm from "@/components/ReservationForm";
import ContactForm from "@/components/ContactForm";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <HeroAurora
        badge="Osteria Notte • West Village"
        headline="A Roman Osteria After Dark—Handmade Pasta, Candlelit."
        subheadline="Osteria Notte is a premium Italian dining room in the heart of Manhattan—seasonal ingredients, slow-simmered sauces, and a wine list built for midnight conversations."
        primaryCta={{ label: "Reserve a Table", href: "/reservations" }}
        secondaryCta={{ label: "View Menu", href: "/menu" }}
      />

      {/* Menu Showcase */}
      <Section id="menu" muted>
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <span className="text-primary tracking-[0.3em] uppercase text-xs">Signature Dishes</span>
          <h2 className="font-serif text-4xl md:text-5xl italic">
            Signature Dishes, Built for the Night.
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A curated menu that balances Roman tradition with modern restraint—bold flavors, clean plating, and seasonal produce.
          </p>
        </div>
        <div className="mx-auto mb-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              name: "Carciofi alla Giudia",
              description: "Crisp whole artichoke, lemon, sea salt, rosemary aioli.",
              price: "$18",
              dietary: ["vegetarian"],
            },
            {
              name: "Cacio e Pepe Notte",
              description: "Tonnarelli, Pecorino Romano DOP, cracked pepper, browned butter finish.",
              price: "$28",
              dietary: ["vegetarian"],
            },
            {
              name: "Pollo alla Diavola",
              description: "Brick-pressed half chicken, chili, lemon, charred broccolini.",
              price: "$38",
              dietary: ["gluten-free"],
            },
          ].map((item) => (
            <div key={item.name} className="flex flex-col">
              <div className="rounded-xl bg-card p-6 shadow transition-shadow hover:shadow-[0_18px_60px_rgba(0,0,0,0.65)]">
                <h3 className="font-serif text-2xl text-foreground mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center gap-3">
                  <span className="text-primary font-medium">{item.price}</span>
                  {item.dietary && (
                    <span className="text-xs rounded-full bg-muted px-3 py-1 text-foreground/85">
                      {item.dietary.join(", ")}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <a href="/menu">
            <span className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-medium uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90">
              Explore Full Menu
            </span>
          </a>
        </div>
      </Section>

      {/* Chef Story (Parallax Feature) */}
      <ParallaxFeatureSection
        headline="Chef Luca Moretti"
        description="From Trastevere to New York—an obsession with simplicity, technique, and ingredients that speak for themselves."
        imageUrl="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg"
        features={[
          {
            icon: "🍝",
            title: "Handmade Pasta Daily",
            description: "Tonnarelli, pappardelle and ravioli—everything from scratch.",
          },
          {
            icon: "🥩",
            title: "Wood-Fired Grilled Secondi",
            description: "Brick-pressed chicken, local strip steak, sea bass.",
          },
          {
            icon: "🍷",
            title: "Italian-First Wine List",
            description: "Barolo, Etna Rosso, and amaro nightcaps curated for the room.",
          },
        ]}
        ctaLabel="Read Our Story"
        ctaHref="/about"
        imageOnRight={false}
      />

      {/* Stats Ribbon */}
      <StatsRibbon
        headline="A Choreographed Experience"
        stats={[
          { value: 46, label: "Seats, Every One Chosen", suffix: "" },
          { value: 300, label: "Italian Bottles in the Cellar", suffix: "+" },
          { value: 21, label: "Reservations Open" , suffix:" days out"},
          { value: 1998, label: "Opened In Manhattan" },
        ]}
      />

      {/* Reservations */}
      <Section id="reservations" className="bg-background">
        <ReservationForm />
      </Section>

      {/* Testimonials */}
      <section id="testimonials">
        <TestimonialsAnimated
          headline="What Guests Remember."
          subheadline="The details matter—timing, warmth, and the feeling of being looked after."
        />
      </section>

      {/* Gallery */}
      <Section id="gallery" muted>
        <HorizontalScrollGallery
          headline="A Room Designed for Candlelight."
          items={[
            {
              imageUrl:
                "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577071/site-images/restaurant/10918163.jpg",
              title: "Main Dining Room",
              description: "Warm brass, velvet shadows, and candlelit tables.",
            },
            {
              imageUrl:
                "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577080/site-images/restaurant/12331540.jpg",
              title: "Handmade Pasta",
              description: "Each shape crafted on a floured Italian board.",
            },
            {
              imageUrl:
                "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577097/site-images/restaurant/11775401.jpg",
              title: "Wine Wall",
              description: "Barolo, Chianti, and rare amaro bottles.",
            },
            {
              imageUrl:
                "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577084/site-images/restaurant/10918168.jpg",
              title: "Cocktails at the Bar",
              description: "Negroni, Americano, and late-night spritz.",
            },
          ]}
        />
      </Section>

      {/* Contact */}
      <Section id="contact" className="!pt-0">
        <ContactForm
          headline="Contact the Osteria Team"
          subheadline="Questions, special requests, or private dining inquiries—reach out and we’ll respond within 24 hours."
          contactInfo={[
            { icon: "📍", label: "214 W 10th St, West Village", value: "NYC 10014" },
            { icon: "📞", label: "Reservations", value: "(212) 555-0198" },
            { icon: "✉️", label: "Email", value: "hello@osterianotte.com" },
          ]}
        />
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Book the Night, Taste the Story"
        description="Limited seating each evening. Reserve now for the full Osteria Notte experience."
        bullets={[
          "Chef tasting available",
          "Late-night cellar pairings",
          "Private table requests"
        ]}
      />
    </main>
  );
}
