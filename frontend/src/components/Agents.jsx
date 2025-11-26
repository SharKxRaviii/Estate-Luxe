import { agents } from "../data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Linkedin, Instagram } from "lucide-react";

const Agents = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Meet Our Experts</h1>
          <p className="text-muted-foreground text-lg">
            Our team of dedicated professionals is here to guide you through every step of your real estate journey with integrity and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <Card key={agent.id} className="overflow-hidden border-0 shadow-lg group">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={agent.image} 
                  alt={agent.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex gap-3 justify-center">
                    <Button size="icon" variant="secondary" className="rounded-full hover:bg-accent hover:text-accent-foreground">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full hover:bg-accent hover:text-accent-foreground">
                      <Mail className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full hover:bg-accent hover:text-accent-foreground">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="text-center p-6 bg-card">
                <h3 className="font-serif text-2xl font-bold text-primary mb-1">{agent.name}</h3>
                <p className="text-accent font-medium uppercase tracking-wider text-sm mb-4">{agent.role}</p>
                <div className="w-12 h-1 bg-border mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  {agent.listings} Active Listings
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Agents;
