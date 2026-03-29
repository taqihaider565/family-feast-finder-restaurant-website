import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { PartyPopper } from "lucide-react";

const EventBooking = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Booking request submitted! We'll contact you soon.");
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-16">
        <div className="text-center animate-fade-in-up">
          <PartyPopper className="h-16 w-16 text-accent mx-auto mb-4" />
          <h2 className="text-3xl text-primary mb-2">Booking Received!</h2>
          <p className="text-muted-foreground mb-6">We'll get back to you within 24 hours to confirm your event.</p>
          <Button onClick={() => setSubmitted(false)}>Submit Another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl md:text-5xl text-center text-primary mb-4">🎈 Book an Event</h1>
        <p className="text-center text-muted-foreground mb-10">Birthdays, parties, corporate gatherings — we make every event special!</p>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Smith" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="john@email.com" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <Input id="date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="guests">Number of Guests</Label>
              <Input id="guests" type="number" min="1" placeholder="10" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Event Type</Label>
            <Select required>
              <SelectTrigger>
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="birthday">Birthday Party</SelectItem>
                <SelectItem value="corporate">Corporate Event</SelectItem>
                <SelectItem value="family">Family Gathering</SelectItem>
                <SelectItem value="wedding">Wedding Reception</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="requests">Special Requests</Label>
            <Textarea id="requests" placeholder="Any dietary needs, decorations, or special arrangements..." rows={4} />
          </div>
          <Button type="submit" size="lg" className="w-full">Submit Booking Request</Button>
        </form>
      </div>
    </div>
  );
};

export default EventBooking;
