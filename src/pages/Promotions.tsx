import { Gift, Baby, Calendar, PartyPopper, Percent, Sun } from "lucide-react";

const promos = [
  { icon: Baby, color: "bg-secondary", title: "Kids Eat Free Tuesdays", desc: "Children under 10 eat free with every paying adult. The whole family wins!" },
  { icon: Percent, color: "bg-primary", title: "20% Off Weekday Lunch", desc: "Monday to Friday, 11 AM – 2 PM. Perfect for a midday feast at a great price." },
  { icon: Sun, color: "bg-accent", title: "Weekend Brunch Special", desc: "Unlimited brunch buffet with complimentary mimosas every Saturday & Sunday." },
  { icon: PartyPopper, color: "bg-festive", title: "Birthday Bonus", desc: "Celebrate your birthday with us! The birthday person eats free with a group of 4+." },
  { icon: Gift, color: "bg-success", title: "Family Combo Deal", desc: "2 adults + 2 kids for just $79.99. Available every day of the week!" },
  { icon: Calendar, color: "bg-secondary", title: "Holiday Feast Packages", desc: "Special holiday menus for Thanksgiving, Christmas & New Year's Eve. Book early!" },
];

const Promotions = () => (
  <div className="min-h-screen py-16">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl md:text-5xl text-center text-primary mb-4">🎉 Promotions & Deals</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">We love giving our guests more reasons to feast. Check out our latest offers!</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {promos.map((p) => (
          <div key={p.title} className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-xl transition-all hover:-translate-y-1">
            <div className={`w-12 h-12 rounded-full ${p.color} flex items-center justify-center mb-4`}>
              <p.icon className="h-6 w-6 text-card" />
            </div>
            <h3 className="text-xl mb-2 text-foreground">{p.title}</h3>
            <p className="text-muted-foreground text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Promotions;
