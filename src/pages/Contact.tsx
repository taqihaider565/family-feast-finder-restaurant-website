import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl text-center text-primary mb-4">Contact Us</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">Have a question or want to make a reservation? We'd love to hear from you!</p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Info */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 shadow-md border border-border space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-bold text-foreground">Address</h3>
                  <p className="text-sm text-muted-foreground">123 Feast Street, Foodtown, FT 12345</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-bold text-foreground">Phone</h3>
                  <p className="text-sm text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-bold text-foreground">Email</h3>
                  <p className="text-sm text-muted-foreground">hello@feastville.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-bold text-foreground">Opening Hours</h3>
                  <p className="text-sm text-muted-foreground">Mon–Fri: 11 AM – 9 PM</p>
                  <p className="text-sm text-muted-foreground">Sat–Sun: 10 AM – 10 PM</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-muted rounded-2xl h-48 flex items-center justify-center border border-border">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-8 w-8 mx-auto mb-2" />
                <p className="text-sm">Google Maps Embed</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-md border border-border space-y-4">
            <h3 className="text-2xl text-primary mb-2">Send a Message</h3>
            <div className="space-y-2">
              <Label htmlFor="c-name">Name</Label>
              <Input id="c-name" placeholder="Your name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-email">Email</Label>
              <Input id="c-email" type="email" placeholder="your@email.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-subject">Subject</Label>
              <Input id="c-subject" placeholder="How can we help?" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-message">Message</Label>
              <Textarea id="c-message" placeholder="Tell us more..." rows={4} required />
            </div>
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
