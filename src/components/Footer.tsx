import { Link } from "react-router-dom";
import { UtensilsCrossed, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background/80 pt-12 pb-6">
    <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <UtensilsCrossed className="h-6 w-6 text-accent" />
          <span className="font-display text-xl text-accent">FeastVille</span>
        </div>
        <p className="text-sm leading-relaxed">The ultimate family buffet experience. Fresh, flavorful, and fun for everyone!</p>
      </div>
      <div>
        <h4 className="font-display text-lg text-accent mb-3">Quick Links</h4>
        <div className="space-y-2 text-sm">
          {["/menu", "/promotions", "/pricing", "/events", "/contact"].map((p) => (
            <Link key={p} to={p} className="block hover:text-accent transition-colors capitalize">
              {p.slice(1)}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-display text-lg text-accent mb-3">Contact</h4>
        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2"><MapPin size={16} /> 123 Feast Street, Foodtown</p>
          <p className="flex items-center gap-2"><Phone size={16} /> (555) 123-4567</p>
          <p className="flex items-center gap-2"><Mail size={16} /> hello@feastville.com</p>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-4 mt-8 pt-4 border-t border-background/10 text-center text-xs text-background/50">
      © 2026 FeastVille Buffet. All rights reserved.
    </div>
  </footer>
);

export default Footer;
