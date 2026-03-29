import { Flame, Leaf, Sparkles } from "lucide-react";

const sections = [
  {
    title: "🥗 Starters",
    items: [
      { name: "Mediterranean Mezze Platter", desc: "Hummus, falafel, pita & fresh veggies", tags: ["vegetarian"] },
      { name: "Crispy Spring Rolls", desc: "Golden fried with sweet chili dip", tags: [] },
      { name: "Tom Yum Soup", desc: "Spicy Thai classic with shrimp", tags: ["spicy"] },
    ],
  },
  {
    title: "🍖 Main Courses",
    items: [
      { name: "Grilled Ribeye Steak", desc: "Chargrilled to perfection with herb butter", tags: [] },
      { name: "Butter Chicken", desc: "Creamy, aromatic, and rich", tags: ["spicy"] },
      { name: "Grilled Salmon Fillet", desc: "With lemon dill sauce", tags: [] },
      { name: "Vegetable Biryani", desc: "Fragrant basmati rice with seasonal veggies", tags: ["vegetarian"] },
    ],
  },
  {
    title: "🔥 Live Stations",
    items: [
      { name: "Fresh Pasta Bar", desc: "Choose your pasta, sauce & toppings", tags: ["vegetarian"] },
      { name: "Teppanyaki Grill", desc: "Meats & seafood grilled live", tags: [] },
      { name: "Carving Station", desc: "Roast lamb, turkey & prime rib", tags: [] },
    ],
  },
  {
    title: "🍰 Desserts",
    items: [
      { name: "Chocolate Fondue", desc: "With fresh fruits & marshmallows", tags: ["vegetarian"] },
      { name: "Crème Brûlée", desc: "Classic French custard", tags: ["vegetarian"] },
      { name: "Mango Sticky Rice", desc: "Sweet coconut Thai treat", tags: ["vegetarian"] },
    ],
  },
];

const tagIcon = (tag: string) => {
  if (tag === "spicy") return <Flame className="h-4 w-4 text-festive" />;
  if (tag === "vegetarian") return <Leaf className="h-4 w-4 text-success" />;
  return null;
};

const MenuHighlights = () => (
  <div className="min-h-screen py-16">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl md:text-5xl text-center text-primary mb-4">Menu Highlights</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">A taste of what awaits you at our buffet. New dishes added weekly!</p>

      <div className="space-y-12">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="text-2xl md:text-3xl mb-6 text-foreground">{section.title}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item) => (
                <div key={item.name} className="bg-card rounded-2xl p-5 shadow-md border border-border hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="flex gap-1 mt-1">
                      {item.tags.map((tag) => (
                        <span key={tag} title={tag}>{tagIcon(tag)}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-1"><Flame className="h-4 w-4 text-festive" /> Spicy</span>
        <span className="flex items-center gap-1"><Leaf className="h-4 w-4 text-success" /> Vegetarian</span>
        <span className="flex items-center gap-1"><Sparkles className="h-4 w-4 text-primary" /> Chef's Pick</span>
      </div>
    </div>
  </div>
);

export default MenuHighlights;
