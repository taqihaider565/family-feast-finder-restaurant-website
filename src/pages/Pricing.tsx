import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const tiers = [
  {
    title: "Weekday Lunch",
    price: "$18.99",
    subtitle: "Mon–Fri, 11 AM – 2 PM",
    features: ["Full buffet access", "Soft drinks included", "Kids under 5 free"],
    highlight: false,
  },
  {
    title: "Weekend Dinner",
    price: "$32.99",
    subtitle: "Sat & Sun, 5 PM – 10 PM",
    features: ["Premium buffet + live stations", "Seafood & carving station", "Dessert bar access", "Welcome drink"],
    highlight: true,
  },
  {
    title: "Weekday Dinner",
    price: "$24.99",
    subtitle: "Mon–Fri, 5 PM – 9 PM",
    features: ["Full buffet + live stations", "Dessert bar access", "Kids under 5 free"],
    highlight: false,
  },
];

const kidsPricing = [
  { age: "Under 5", price: "Free" },
  { age: "5–10 years", price: "50% off adult price" },
  { age: "11–15 years", price: "25% off adult price" },
];

const Pricing = () => (
  <div className="min-h-screen py-16">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl md:text-5xl text-center text-primary mb-4">Pricing</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">Simple, transparent pricing. Eat as much as you want — no hidden fees!</p>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {tiers.map((t) => (
          <div key={t.title} className={`rounded-2xl p-6 shadow-md border-2 transition-shadow hover:shadow-xl ${t.highlight ? "border-primary bg-primary/5 scale-105" : "border-border bg-card"}`}>
            {t.highlight && <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">Most Popular</span>}
            <h3 className="text-2xl text-foreground mb-1">{t.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{t.subtitle}</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-primary">{t.price}</span>
              <span className="text-muted-foreground text-sm"> / person</span>
            </div>
            <ul className="space-y-2 mb-6">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="h-4 w-4 text-success" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/events">
              <Button className="w-full" variant={t.highlight ? "default" : "outline"}>Reserve Now</Button>
            </Link>
          </div>
        ))}
      </div>

      {/* Kids pricing */}
      <div className="max-w-md mx-auto bg-card rounded-2xl p-6 shadow-md border border-border">
        <h3 className="text-2xl text-center text-primary mb-4">👶 Kids Pricing</h3>
        <div className="space-y-3">
          {kidsPricing.map((k) => (
            <div key={k.age} className="flex justify-between items-center py-2 border-b border-border last:border-0">
              <span className="text-foreground font-semibold">{k.age}</span>
              <span className="text-primary font-bold">{k.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Pricing;
