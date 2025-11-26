import { useState } from "react";
import { properties } from "../data/mockData";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Slider } from "@/components/ui/slider";
import { MapPin, Bed, Bath, Square, Search, Filter } from "lucide-react";

const Listings = () => {
  const [priceRange, setPriceRange] = useState([0, 20000000]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-secondary/10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-primary mb-2">Exclusive Listings</h1>
          <p className="text-muted-foreground">Browse our curated collection of luxury properties.</p>
        </div>

        {/* Filters */}
        <div className="bg-background p-6 rounded-lg shadow-sm border border-border mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Search Location or Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Beverly Hills, Villa, etc..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Property Type</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
               <Button className="w-full bg-primary text-primary-foreground">
                 <Filter className="w-4 h-4 mr-2" /> Apply Filters
               </Button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Link to={`/properties/${property.id}`} key={property.id} className="group">
              <Card className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col bg-card">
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
        
        {filteredProperties.length === 0 && (
            <div className="text-center py-20">
                <h3 className="text-xl font-serif text-muted-foreground">No properties found matching your criteria.</h3>
            </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
