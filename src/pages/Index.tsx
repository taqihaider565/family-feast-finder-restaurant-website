import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, Users, Flame, IceCreamCone, Globe, ChefHat } from "lucide-react";
import heroImg from "@/assets/hero-buffet.jpg";

const categories = [
  { icon: Globe, title: "International", desc: "Cuisines from around the world" },
  { icon: Flame, title: "Live Stations", desc: "Freshly prepared right before you" },
  { icon: IceCreamCone, title: "Desserts", desc: "Sweet endings for every taste" },
  { icon: ChefHat, title: "Chef's Specials", desc: "Signature dishes daily" },
];

const testimonials = [
  { name: "The Johnson Family", text: "Best family dinner spot! The kids loved the dessert station and we loved the variety.", rating: 5 },
  { name: "Maria & Friends", text: "Perfect for our group outing. So much to choose from and great value!", rating: 5 },
  { name: "David P.", text: "The live cooking station is amazing. Fresh pasta made right in front of you!", rating: 4 },
];

const Index = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Delicious buffet spread" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
      <div className="relative z-10 text-center px-4 max-w-3xl animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl text-background mb-4 drop-shadow-lg">
          All You Can Feast!
        </h1>
        <p className="text-lg md:text-xl text-background/90 mb-8 font-semibold">
          Endless variety, incredible flavors, and the best family dining experience in town.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/events">
            <Button variant="hero" size="xl">Reserve a Table</Button>
          </Link>
          <Link to="/menu">
            <Button variant="outline" size="xl" className="border-background/50 text-background hover:bg-background/20">
              View Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-4 text-primary">Explore Our Buffet</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">From sizzling live stations to decadent desserts — there's something for everyone.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c) => (
            <div key={c.title} className="bg-card rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow border border-border group">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <c.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl mb-2 text-foreground">{c.title}</h3>
              <p className="text-muted-foreground text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Promos Banner */}
    <section className="bg-primary py-12 md:py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl text-primary-foreground mb-4">🎉 Kids Eat Free Every Tuesday!</h2>
        <p className="text-primary-foreground/90 mb-6 text-lg">Plus weekend brunch specials and family combo deals.</p>
        <Link to="/promotions">
          <Button variant="hero" size="lg">See All Deals</Button>
        </Link>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-primary">What Our Guests Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card rounded-2xl p-6 shadow-md border border-border">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-secondary" />
                <span className="font-bold text-foreground">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-primary mb-4">Ready to Feast?</h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Book your table today and enjoy the best buffet experience with your family and friends.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/events"><Button size="lg">Book an Event</Button></Link>
          <Link to="/pricing"><Button variant="outline" size="lg">View Pricing</Button></Link>
        </div>
      </div>
    </section>
  </div>
);

export default Index;
