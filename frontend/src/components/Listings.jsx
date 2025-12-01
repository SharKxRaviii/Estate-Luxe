import React, { useState, useEffect } from "react";
import { properties } from "../data/mockData";
import { Link } from "react-router-dom";
import { MapPin, Bed, Bath, Square, Search, Filter, ArrowRight } from "lucide-react";


// --- Animation Component ---
const FadeIn = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = React.useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Custom Components ---

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors ${className}`}>
    {children}
  </span>
);

const Input = ({ className, ...props }) => (
  <input
    className={`flex h-12 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Select = ({ value, onChange, options, className }) => (
  <div className="relative">
    <select
      value={value}
      onChange={onChange}
      className={`flex h-12 w-full appearance-none rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
      <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
      </svg>
    </div>
  </div>
);

const Button = ({ className, children, ...props }) => (
  <button
    className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-12 px-4 py-2 ${className}`}
    {...props}
  >
    {children}
  </button>
);

// --- Main Listings Component ---

const Listings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyType, setPropertyType] = useState("all");

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = propertyType === "all" || p.type === propertyType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-700 selection:text-white pt-24 pb-16">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <FadeIn>
          <div className="mb-12 text-center md:text-left">
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-slate-900 mb-4">Exclusive Listings</h1>
            <p className="text-slate-500 text-lg font-light max-w-2xl">
              Browse our curated collection of luxury properties, handpicked for their exceptional design and prime locations.
            </p>
          </div>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={200}>
          <div className="bg-white p-8 rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              
              {/* Search Input */}
              <div className="space-y-2 md:col-span-6 lg:col-span-5">
                <label className="text-sm font-medium text-slate-700">Search Location or Keyword</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="Beverly Hills, Villa, etc..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Type Select */}
              <div className="space-y-2 md:col-span-6 lg:col-span-4">
                <label className="text-sm font-medium text-slate-700">Property Type</label>
                <Select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  options={[
                    { value: "all", label: "All Types" },
                    { value: "villa", label: "Villa" },
                    { value: "house", label: "House" },
                    { value: "penthouse", label: "Penthouse" }
                  ]}
                />
              </div>

              {/* Filter Button (Visual only as logic is realtime) */}
              <div className="md:col-span-12 lg:col-span-3">
                 <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 shadow-md">
                   <Filter className="w-4 h-4 mr-2" /> Apply Filters
                 </Button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <FadeIn key={property.id} delay={index * 50 + 200}>
              <Link to={`/properties/${property.id}`} className="group block h-full">
                <div className="bg-white rounded-lg overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col group-hover:-translate-y-1">
                  
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-slate-900/90 text-white backdrop-blur-sm">
                        {property.status}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-white/95 backdrop-blur-md text-slate-900 font-serif font-bold px-4 py-2 rounded-sm shadow-lg border border-slate-100">
                        ${property.price.toLocaleString()}
                      </span>
                    </div>
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-500" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center text-amber-600 text-sm font-medium mb-3">
                      <MapPin className="w-4 h-4 mr-1" /> {property.location}
                    </div>
                    
                    <h3 className="font-serif text-2xl font-medium text-slate-900 mb-4 group-hover:text-amber-600 transition-colors line-clamp-1">
                      {property.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 text-slate-500 text-sm">
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-slate-400" /> 
                        <span>{property.beds} <span className="hidden sm:inline">Beds</span></span>
                      </div>
                      <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
                        <Bath className="w-4 h-4 text-slate-400" /> 
                        <span>{property.baths} <span className="hidden sm:inline">Baths</span></span>
                      </div>
                      <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
                        <Square className="w-4 h-4 text-slate-400" /> 
                        <span>{property.sqft.toLocaleString()} <span className="hidden sm:inline">SqFt</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <FadeIn>
            <div className="text-center py-32 bg-white rounded-xl border border-slate-100 border-dashed">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-2">No properties found</h3>
              <p className="text-slate-500">Try adjusting your search terms or filters.</p>
              <button 
                onClick={() => {setSearchTerm(""); setPropertyType("all");}}
                className="mt-6 text-amber-600 font-medium hover:text-amber-700 underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
};

export default Listings;
