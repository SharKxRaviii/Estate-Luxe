import { agents } from "../data/mockData";
import React, { useState, useEffect } from "react";
import { Phone, Mail, Linkedin, Instagram, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// --- Animation Component (Re-used for consistency) ---
const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = React.useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Observe once
        }
      });
    }, { threshold: 0.1 }); // Trigger when 10% of the item is visible

    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 transform ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Custom Components ---

// Button styled for EstateLuxe (Slate/Amber)
const Button = ({ className = "", children, ...props }) => (
  <a
    className={`inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors h-10 w-10 p-0 shadow-md 
    bg-white text-slate-900 hover:bg-amber-600 hover:text-white 
    ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${className}`}
    {...props}
  >
    {children}
  </a>
);

// Card styled for EstateLuxe
const Card = ({ className, children }) => (
  <div className={`rounded-xl bg-white shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

// CardContent styled for EstateLuxe
const CardContent = ({ className, children }) => (
  <div className={`p-8 ${className}`}>
    {children}
  </div>
);

// --- Main Agents Component ---

const Agents = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-700 selection:text-white pt-24 pb-16">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <FadeIn>
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-slate-900 mb-4">Meet Our Experts</h1>
            <p className="text-slate-500 text-lg font-light">
              Our team of dedicated professionals is here to guide you through every step of your real estate journey with integrity, market expertise, and personalized service.
            </p>
          </div>
        </FadeIn>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <FadeIn key={agent.id} delay={index * 150 + 100}> {/* Staggered fade-in */}
              <Card className="group transition-transform duration-500 hover:scale-[1.02] hover:shadow-2xl">
                {/* Image & Overlay */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img 
                    src={agent.image} 
                    alt={agent.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x500/0f172a/ffffff?text=Agent"; }}
                  />
                  
                  {/* Contact Buttons Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex gap-3 justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                      <Button href={agent.phone} aria-label={`Call ${agent.name}`}>
                        <Phone className="w-5 h-5" />
                      </Button>
                      <Button href={agent.email} aria-label={`Email ${agent.name}`}>
                        <Mail className="w-5 h-5" />
                      </Button>
                      <Button href={agent.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn for ${agent.name}`}>
                        <Linkedin className="w-5 h-5" />
                      </Button>
                      <Button href={agent.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram for ${agent.name}`}>
                        <Instagram className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <CardContent className="text-center">
                  <h3 className="font-serif text-2xl font-medium text-slate-900 mb-1">{agent.name}</h3>
                  <p className="text-amber-600 font-semibold uppercase tracking-wider text-sm mb-4">{agent.role}</p>
                  <div className="w-16 h-0.5 bg-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500 text-sm">
                    {agent.listings} Active Listings
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
        
        {/* Call to Action */}
        <FadeIn delay={agents.length * 100 + 300}>
          <div className="text-center mt-20">
            <Link 
              to="/contact" 
              className="inline-flex items-center text-lg font-medium text-amber-600 hover:text-amber-700 transition-colors group"
            >
              Inquire About Representation 
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>

      </div>
    </div>
  );
};

export default Agents;