import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Star, Home, MapPin, Bed, Bath, Square } from "lucide-react";
import { properties, testimonials, agents } from "../data/mockData";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop" 
            alt="Luxury Home" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6 animate-fade-in">
          <Badge variant="outline" className="text-white border-white/30 px-4 py-1 text-sm uppercase tracking-widest mb-4">
            Exclusive Real Estate
          </Badge>
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
            Discover Your <br />
            <span className="text-accent italic">Perfect Sanctuary</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Explore the world's most prestigious properties. We curate homes that define luxury, elegance, and comfort.
          </p>
          
          {/* Search Bar */}
          <div className="mt-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20 flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <Input 
                placeholder="Search by location, property type..." 
                className="bg-white/90 border-0 h-12 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="w-full md:w-48">
               <Button className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg">
                 Search
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-4">Featured Properties</h2>
              <p className="text-muted-foreground max-w-xl">Handpicked selection of our most exclusive listings available now.</p>
            </div>
            <Link to="/properties">
              <Button variant="outline" className="hidden md:flex border-primary/20 hover:bg-primary hover:text-white">
                View All Properties <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 3).map((property) => (
              <Link to={`/properties/${property.id}`} key={property.id} className="group">
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-white hover:bg-primary">{property.status}</Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-white/90 backdrop-blur text-primary font-bold px-4 py-2 rounded-sm shadow-sm">
                        ${property.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-grow">
                    <div className="flex items-center text-accent text-sm font-medium mb-2">
                      <MapPin className="w-4 h-4 mr-1" /> {property.location}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center justify-between text-muted-foreground text-sm border-t border-border pt-4">
                      <div className="flex items-center gap-1"><Bed className="w-4 h-4" /> {property.beds} Beds</div>
                      <div className="flex items-center gap-1"><Bath className="w-4 h-4" /> {property.baths} Baths</div>
                      <div className="flex items-center gap-1"><Square className="w-4 h-4" /> {property.sqft.toLocaleString()} Sq Ft</div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/properties">
              <Button variant="outline" className="w-full">View All Properties</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-accent" />
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop" 
                alt="Interior Design" 
                className="w-full h-auto rounded-sm shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-accent" />
            </div>
            
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                Experience the Art of <br />
                <span className="text-accent">Exceptional Living</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                We don't just sell properties; we curate lifestyles. With over 20 years of experience in the luxury market, our team provides unparalleled access to the world's most coveted real estate.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent mb-2">
                    <Star className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl font-semibold">Premium Listings</h4>
                  <p className="text-sm text-white/60">Access to off-market and exclusive properties.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent mb-2">
                    <Home className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl font-semibold">Expert Guidance</h4>
                  <p className="text-sm text-white/60">Personalized support through every step.</p>
                </div>
              </div>
              
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 mt-4">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-serif text-4xl font-bold text-primary mb-16">Client Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-secondary/20 border-none p-8 relative">
                <div className="absolute top-8 left-8 text-accent/20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.925 14.929 15.087C15.537 14.249 16.345 13.656 17.353 13.308V12.06C16.515 12.24 15.845 12.696 15.343 13.428C14.841 14.16 14.59 15.024 14.59 16.02V21H14.017ZM5 21L5 18C5 16.896 5.304 15.925 5.912 15.087C6.52 14.249 7.328 13.656 8.336 13.308V12.06C7.498 12.24 6.828 12.696 6.326 13.428C5.824 14.16 5.573 15.024 5.573 16.02V21H5Z" />
                  </svg>
                </div>
                <CardContent className="pt-8">
                  <p className="text-lg text-muted-foreground italic mb-6 relative z-10">"{testimonial.content}"</p>
                  <div className="flex items-center justify-center gap-4">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className="text-left">
                      <h4 className="font-serif font-bold text-primary">{testimonial.name}</h4>
                      <p className="text-xs text-accent uppercase tracking-wider">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Let our expert agents guide you through the journey of finding the perfect property that suits your lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto">
                Browse Properties
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary w-full sm:w-auto">
                Contact an Agent
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
