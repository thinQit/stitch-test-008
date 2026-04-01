'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface ContactFormProps {
  headline: string;
  subheadline?: string;
  contactInfo?: ContactInfo[];
}

export function ContactForm({
  headline = "Secure Your Table",
  subheadline = "Reservations are held for 15 minutes. For parties over 6, please contact us directly.",
  contactInfo = [
    { icon: "🕯️", label: "Reservations", value: "+39 000 0000" },
    { icon: "🍷", label: "Private Dining", value: "Available for 6+ guests" },
    { icon: "📍", label: "Location", value: "Rome, Italy" },
  ],
}: ContactFormProps) {
  return (
    <section id="reservations" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl italic">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="border-0 bg-card/95">
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="uppercase tracking-widest text-xs text-muted-foreground">Date of Visit</Label>
                    <Input id="date" type="date" className="bg-transparent border-x-0 border-t-0 border-b border-border rounded-none px-0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="uppercase tracking-widest text-xs text-muted-foreground">Guests</Label>
                    <Input id="guests" placeholder="2 People" className="bg-transparent border-x-0 border-t-0 border-b border-border rounded-none px-0" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="uppercase tracking-widest text-xs text-muted-foreground">Name</Label>
                    <Input id="name" placeholder="Your Name" className="bg-transparent border-x-0 border-t-0 border-b border-border rounded-none px-0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="uppercase tracking-widest text-xs text-muted-foreground">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+39 000 0000" className="bg-transparent border-x-0 border-t-0 border-b border-border rounded-none px-0" />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-[linear-gradient(135deg,#fcc571,#deaa58)] text-[#442c00] uppercase tracking-[0.2em] font-extrabold">
                  Confirm Reservation
                </Button>
              </form>
            </CardContent>
          </Card>
          <div className="flex flex-col justify-center space-y-8">
            {contactInfo.map(function(info, i) {
              return (
                <div key={i} className="flex items-start gap-4">
                  <span className="text-2xl">{info.icon}</span>
                  <div>
                    <p className="font-semibold text-foreground">{info.label}</p>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
