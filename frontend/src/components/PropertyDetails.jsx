import { useParams } from "react-router-dom";
import { properties, agents } from "../data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Bed, Bath, Square, Check, Phone, Mail, Calendar } from "lucide-react";
import { toast } from "sonner";

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id)) || properties[0];
  const agent = agents[0]; // Mock agent assignment

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast.success("Inquiry sent successfully! An agent will contact you shortly.");
  };

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Image Gallery Hero */}
      <div className="h-[60vh] md:h-[70vh] relative w-full overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto">
          <Badge className="bg-accent text-accent-foreground mb-4 hover:bg-accent">{property.status}</Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2">{property.title}</h1>
          <div className="flex items-center text-white/90 text-lg">
            <MapPin className="w-5 h-5 mr-2 text-accent" /> {property.location}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-secondary/20 rounded-lg border border-border">
              <div className="text-center border-r border-border last:border-0">
                <div className="text-3xl font-serif font-bold text-primary">{property.beds}</div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">Bedrooms</div>
              </div>
              <div className="text-center border-r border-border last:border-0">
                <div className="text-3xl font-serif font-bold text-primary">{property.baths}</div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">Bathrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-serif font-bold text-primary">{property.sqft.toLocaleString()}</div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">Sq Ft</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">About this Property</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {property.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {["Smart Home", "Swimming Pool", "Gym", "Wine Cellar", "3 Car Garage", "Garden", "Security System", "Fireplace", "Home Theater"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <Check className="w-3 h-3" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Location</h2>
              <div className="w-full h-80 bg-secondary/30 rounded-lg flex items-center justify-center border border-border">
                <p className="text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-6 h-6" /> Map View Unavailable in Prototype
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Price Card */}
            <Card className="border-border shadow-lg sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <div className="text-4xl font-serif font-bold text-primary">${property.price.toLocaleString()}</div>
                </div>
                
                <div className="pt-6 border-t border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={agent.image} alt={agent.name} className="w-16 h-16 rounded-full object-cover border-2 border-accent" />
                    <div>
                      <h4 className="font-bold text-primary">{agent.name}</h4>
                      <p className="text-sm text-muted-foreground">{agent.role}</p>
                    </div>
                  </div>
                  
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <Input placeholder="Your Name" required />
                    <Input placeholder="Email Address" type="email" required />
                    <Input placeholder="Phone Number" type="tel" />
                    <Textarea placeholder="I am interested in this property..." className="h-32" />
                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Schedule Viewing
                    </Button>
                    <Button type="button" variant="outline" className="w-full">
                      <Phone className="w-4 h-4 mr-2" /> Call Agent
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
