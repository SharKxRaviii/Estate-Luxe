import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import { properties, agents } from "../data/mockData";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
import { MapPin, Bed, Bath, Square, Check, Phone, Mail, Calendar, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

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
  <span className={`inline-flex items-center rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 ${className}`}>
    {children}
  </span>
);

const Input = ({ className, ...props }) => (
  <input
    className={`flex h-12 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Textarea = ({ className, ...props }) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Button = ({ className, children, variant = "primary", ...props }) => {
  const variants = {
    primary: "bg-amber-500 text-white hover:bg-amber-600 shadow-md",
    outline: "border border-slate-200 bg-white hover:bg-slate-100 text-slate-900"
  };
  
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-12 px-4 py-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// --- Main Component ---

const PropertyDetails = () => {
  const params = useParams();
  // Robust fallback: try to find by ID, or default to the first property if not found/no ID
  const propertyId = params.id ? parseInt(params.id) : 1;
  const property = properties.find(p => p.id === propertyId) || properties[0];
  const agent = agents[0]; 

  const [submissionStatus, setSubmissionStatus] = useState(null);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmissionStatus('loading');
    setTimeout(() => {
      setSubmissionStatus('success');
      setTimeout(() => setSubmissionStatus(null), 5000);
    }, 1500);
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [propertyId]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-700 selection:text-white">
      
      {/* 1. HERO IMAGE SECTION */}
      <div className="h-[60vh] md:h-[75vh] relative w-full overflow-hidden">
        <div className="absolute top-6 left-6 z-20">
          <Link to="/properties">
            <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-all border border-white/20">
              <ArrowLeft className="w-4 h-4" /> Back to Collection
            </button>
          </Link>
        </div>
        
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover animate-in fade-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto">
          <FadeIn>
            <Badge className="bg-amber-500 text-white border-none mb-4 uppercase tracking-widest px-4 py-1.5">
              {property.status}
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white mb-4 leading-tight">
              {property.title}
            </h1>
            <div className="flex items-center text-slate-200 text-lg md:text-xl font-light">
              <MapPin className="w-5 h-5 mr-2 text-amber-500" /> {property.location}
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          
          {/* 2. MAIN CONTENT (Left Column) */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Key Stats */}
            <FadeIn delay={100}>
              <div className="grid grid-cols-3 gap-4 p-8 bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="text-center border-r border-slate-100 last:border-0">
                  <div className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-1">{property.beds}</div>
                  <div className="text-slate-500 text-xs md:text-sm uppercase tracking-widest font-medium">Bedrooms</div>
                </div>
                <div className="text-center border-r border-slate-100 last:border-0">
                  <div className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-1">{property.baths}</div>
                  <div className="text-slate-500 text-xs md:text-sm uppercase tracking-widest font-medium">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-1">{property.sqft.toLocaleString()}</div>
                  <div className="text-slate-500 text-xs md:text-sm uppercase tracking-widest font-medium">Sq Ft</div>
                </div>
              </div>
            </FadeIn>

            {/* Description */}
            <FadeIn delay={200}>
              <div>
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">About this Property</h2>
                <div className="prose prose-lg text-slate-600 font-light leading-relaxed max-w-none">
                  <p>{property.description}</p>
                  <p className="mt-4">
                    Every element of this residence speaks to a refined lifestyle. From the grand entrance to the private retreat areas, the flow of the home is designed for both large-scale entertaining and intimate family moments. High ceilings, custom millwork, and state-of-the-art technology are integrated seamlessly throughout the estate.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Amenities */}
            <FadeIn delay={300}>
              <div>
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8">Premium Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-6">
                  {["Smart Home", "Swimming Pool", "Gym", "Wine Cellar", "3 Car Garage", "Garden", "Security System", "Fireplace", "Home Theater"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-slate-600 group">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="font-light text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Location / Map Placeholder */}
            <FadeIn delay={400}>
              <div>
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">Location</h2>
                <div className="w-full h-96 bg-slate-900/5 rounded-2xl flex flex-col items-center justify-center border border-slate-200 relative overflow-hidden group">
                  {/* Decorative map pattern background */}
                  <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                  
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 z-10 group-hover:scale-110 transition-transform">
                    <MapPin className="w-8 h-8 text-amber-500" />
                  </div>
                  <p className="text-slate-500 font-medium z-10">Map View</p>
                  <p className="text-slate-400 text-sm z-10">(Interactive map unavailable in preview)</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* 3. SIDEBAR (Right Column) */}
          <div className="relative">
            <div className="sticky top-8 space-y-8">
              
              {/* Price & Agent Card */}
              <FadeIn delay={150}>
                <div className="bg-white rounded-2xl shadow-2xl shadow-slate-900/10 border border-slate-100 overflow-hidden">
                  <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                    <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-2">Listing Price</p>
                    <div className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                      ${property.price.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="p-8">
                    {/* Agent Info */}
                    <div className="flex items-center gap-5 mb-8">
                      <div className="relative">
                        <img 
                          src={agent.image} 
                          alt={agent.name} 
                          className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100" 
                        />
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">{agent.name}</h4>
                        <p className="text-sm text-amber-600 font-medium">{agent.role}</p>
                      </div>
                    </div>
                    
                    {/* Contact Form */}
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      {submissionStatus === 'success' && (
                        <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md mb-4 flex items-center gap-2">
                           <Check className="w-4 h-4" /> Inquiry sent successfully!
                        </div>
                      )}

                      <Input placeholder="Your Name" required />
                      <Input placeholder="Email Address" type="email" required />
                      <Input placeholder="Phone Number" type="tel" />
                      <Textarea placeholder="I am interested in this property..." className="h-32 resize-none" />
                      
                      <Button 
                        type="submit" 
                        className="w-full text-lg mt-2"
                        disabled={submissionStatus === 'loading'}
                      >
                        {submissionStatus === 'loading' ? 'Sending...' : 'Schedule Viewing'}
                      </Button>
                      
                      <Button type="button" variant="outline" className="w-full">
                        <Phone className="w-4 h-4 mr-2" /> Call Agent
                      </Button>
                    </form>
                  </div>
                  
                  <div className="bg-slate-50 p-4 text-center text-xs text-slate-400 border-t border-slate-100">
                    EstateLuxe Real Estate Group • Lic #12345678
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;