import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Star, MapPin, Bed, Bath, Square, ArrowUpRight } from "lucide-react";
import React, { useState, useEffect } from 'react';
import { properties, testimonials, agents } from "../data/mockData";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";



const Section = ({ children, className = "", id = "" }) => (
  <section id={id} className={`py-20 md:py-32 ${className}`}>
    {children}
  </section>
);

const Container = ({ children, className = "" }) => (
  <div className={`container mx-auto px-6 md:px-12 ${className}`}>
    {children}
  </div>
);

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

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-700 selection:text-white">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('Hero-image.png')" }} // https://images.pexels.com/photos/87223/pexels-photo-87223.jpeg
        >
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        </div>
        
        <Container className="relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center text-white">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                <span className="text-xs font-medium tracking-widest uppercase">Exclusive Real Estate</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={200}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6">
                Discover Your <br />
                <span className="italic text-amber-500">Perfect Sanctuary</span>
              </h1>
            </FadeIn>

            <FadeIn delay={400}>
              <p className="text-lg md:text-xl text-slate-200 font-light max-w-2xl mx-auto mb-10">
                Explore the world's most prestigious properties. We curate homes that define luxury, elegance, and comfort.
              </p>
            </FadeIn>
            
            {/* Search Bar - Glassmorphism (Mobile-optimized with w-full button) */}
            <FadeIn delay={600}>
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto shadow-2xl">
                <div className="flex-grow relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 w-5 h-5" />
                  <input 
                    type="text"
                    placeholder="Search by location, property type..." 
                    className="w-full h-12 pl-12 pr-4 bg-transparent border-none text-white placeholder:text-white/60 focus:ring-0 focus:outline-none rounded-full"
                  />
                </div>
                <button className="h-12 px-8 rounded-full bg-white text-slate-900 font-medium hover:bg-amber-500 hover:text-white transition-all duration-300 w-full sm:w-auto">
                  Search
                </button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </div>

      {/* 2. FEATURED PROPERTIES */}
      <Section className="bg-white">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <FadeIn>
              <h2 className="text-amber-600 font-semibold tracking-widest text-xs uppercase mb-3">Curated Listings</h2>
              <h3 className="font-serif text-4xl text-slate-900">Featured Properties</h3>
            </FadeIn>
            <FadeIn delay={200}>
              <Link to="/properties">
                <button className="hidden md:flex items-center gap-2 text-slate-900 border-b border-slate-900 pb-1 hover:text-amber-600 hover:border-amber-600 transition-all">
                  View Collection <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {properties.slice(0, 3).map((property, idx) => (
              <FadeIn key={property.id} delay={idx * 50}>
                <Link to={`/properties/${property.id}`} className="group block">
                  <div className="bg-slate-50 border border-slate-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-slate-200">
                    {/* Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={property.image} 
                        alt={property.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 bg-slate-900/90 text-white text-xs px-3 py-1 uppercase tracking-wider">
                        {property.status}
                      </div>
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-500" />
                    </div>
                    
                    {/* Content */}
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-2xl font-serif text-slate-900">
                          ${property.price.toLocaleString()}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-medium text-slate-700 mb-2 group-hover:text-amber-600 transition-colors line-clamp-1">
                        {property.title}
                      </h3>
                      
                      <div className="flex items-center text-slate-500 text-sm mb-6">
                        <MapPin className="w-4 h-4 mr-1 text-amber-500" /> 
                        {property.location}
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-slate-500 text-sm">
                        <div className="flex items-center gap-2"><Bed className="w-4 h-4" /> {property.beds} <span className="hidden sm:inline">Beds</span></div>
                        <div className="flex items-center gap-2"><Bath className="w-4 h-4" /> {property.baths} <span className="hidden sm:inline">Baths</span></div>
                        <div className="flex items-center gap-2"><Square className="w-4 h-4" /> {property.sqft.toLocaleString()} <span className="hidden sm:inline">Sq Ft</span></div>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/properties">
              <button className="px-6 py-3 border border-slate-300 w-full hover:bg-slate-50">View All Properties</button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* 3. WHY CHOOSE US (Company/Trust Section) */}
      <Section className="bg-slate-900 text-white relative overflow-hidden">
        {/* Hiding the complex skew decorative element on mobile for better stability and focus */}
        <div className="hidden lg:block absolute top-0 right-0 w-1/3 h-full bg-slate-800/20 skew-x-12 translate-x-20"></div>
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Text Side */}
            <div className="lg:col-span-5 space-y-8">
              <FadeIn>
                <div className="w-16 h-1 bg-amber-500 mb-8"></div>
                <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                  Experience the Art of <br />
                  <span className="text-amber-500 italic">Exceptional Living</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed font-light">
                  We don't just sell properties; we curate lifestyles. With over 20 years of experience in the luxury market, our team provides unparalleled access to the world's most coveted real estate.
                </p>
                
                <div className="pt-4 flex flex-col gap-4">
                  {[
                    "Access to exclusive off-market listings",
                    "Personalized concierge service",
                    "Global network of high-net-worth buyers"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full border border-amber-500/30 flex items-center justify-center">
                        <ArrowUpRight className="w-3 h-3 text-amber-500" />
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                   <button className="px-8 py-4 bg-white text-slate-900 font-medium hover:bg-amber-500 hover:text-white transition-all">
                     Our Methodology
                   </button>
                </div>
              </FadeIn>
            </div>

            {/* Image Side */}
            <div className="lg:col-span-7 relative">
              <FadeIn delay={100}>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1736319666684-a0f1f6b679cc?q=80&w=870&auto=format&fit=crop" 
                    alt="Interior Design" 
                    className="w-full h-auto shadow-2xl border-[8px] border-white/5"
                  />
                  <div className="absolute -bottom-10 -left-10 bg-slate-800 p-8 shadow-xl max-w-xs hidden md:block border border-white/10">
                    <div className="flex gap-1 text-amber-400 mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <p className="text-white font-serif text-lg italic">"The most professional team I've ever worked with."</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. TESTIMONIALS */}
      <Section className="bg-amber-50/50">
        <Container>
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif text-4xl text-slate-900 mb-4">Client Stories</h2>
              <div className="w-24 h-0.5 bg-slate-200 mx-auto"></div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <FadeIn key={testimonial.id} delay={idx * 50}>
                <div className="bg-white p-10 shadow-sm border border-slate-100 h-full relative group hover:shadow-md transition-shadow">
                  <div className="text-amber-200 absolute top-6 right-8 opacity-50 group-hover:opacity-100 transition-opacity">
                     <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.925 14.929 15.087C15.537 14.249 16.345 13.656 17.353 13.308V12.06C16.515 12.24 15.845 12.696 15.343 13.428C14.841 14.16 14.59 15.024 14.59 16.02V21H14.017ZM5 21L5 18C5 16.896 5.304 15.925 5.912 15.087C6.52 14.249 7.328 13.656 8.336 13.308V12.06C7.498 12.24 6.828 12.696 6.326 13.428C5.824 14.16 5.573 15.024 5.573 16.02V21H5Z" /></svg>
                  </div>
                  <p className="text-slate-600 italic mb-8 relative z-10 font-light text-lg leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                    <div>
                      <h4 className="font-serif font-bold text-slate-900">{testimonial.name}</h4>
                      <p className="text-xs text-amber-600 uppercase tracking-wider">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. CTA BANNER */}
      <Section className="py-24 relative isolate overflow-hidden bg-slate-900">
        <img 
          src="https://images.pexels.com/photos/87223/pexels-photo-87223.jpeg" 
          alt="Background" 
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-900 via-slate-900/40" />
        
        <Container className="text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Ready to find your dream home?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg font-light">
              Let our expert agents guide you through the journey of finding the perfect property that suits your lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties">
                <button className="px-8 py-4 bg-amber-500 text-white font-medium hover:bg-amber-600 transition-colors w-full sm:w-auto">
                  Browse Properties
                </button>
              </Link>
              <Link to="/contact">
                <button className="px-8 py-4 bg-transparent border border-white text-white font-medium hover:bg-white hover:text-slate-900 transition-colors w-full sm:w-auto">
                  Contact an Agent
                </button>
              </Link>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </div>
  );
};

export default HomePage;