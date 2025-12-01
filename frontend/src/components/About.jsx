import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Shield, Users, Award, Home, Building2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Reusable UI Components for consistency ---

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

// --- Main Page Component ---

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-amber-700 selection:text-white">
      
      {/* Injecting Fonts for the Preview */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* 1. HERO SECTION */}
      <div className="relative h-[85vh] w-full overflow-hidden">
        {/* Background Image with Parallax-like fix */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2666&auto=format&fit=crop')" }}
        />
        {/* Premium Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />

        <Container className="relative h-full flex items-center z-10">
          <div className="max-w-2xl text-white pt-20">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 border-l-2 border-amber-500 pl-4 mb-6">
                <span className="text-amber-400 tracking-[0.2em] text-sm font-semibold uppercase">Est. 2004</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="font-serif text-5xl md:text-7xl font-medium leading-tight mb-8">
                Curating the World's <br/>
                <span className="italic text-amber-500">Finest Properties.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-lg mb-10 border-l border-white/20 pl-6">
                EstateLuxe is more than a brokerage; it is a legacy of trust. We bridge the gap between discerning buyers and architectural masterpieces.
              </p>
              <button className="group bg-white text-slate-900 px-8 py-4 font-medium tracking-wide transition-all hover:bg-amber-500 hover:text-white flex items-center gap-3">
                EXPLORE OUR LEGACY
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </FadeIn>
          </div>
        </Container>
      </div>

      {/* 2. THE VISION / MISSION (Split Layout) */}
      <Section className="bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
            
            {/* Image Composition */}
            <div className="relative order-2 lg:order-1">
              <FadeIn>
                <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
                  <img 
                    src="Estate-Luxe-vision.png" 
                    alt="Luxury Interior" 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-10 -left-10 w-2/3 h-2/3 border-[1px] border-slate-200 -z-0 hidden md:block" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-100 -z-0 hidden md:block" />
              </FadeIn>
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <FadeIn delay={200}>
                <h2 className="text-amber-600 font-semibold tracking-widest text-xs uppercase mb-2">Our Philosophy</h2>
                <h3 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight">
                  Luxury is not a price point. <br/>
                  <span className="text-slate-400 italic">It's an experience.</span>
                </h3>
              </FadeIn>
              
              <FadeIn delay={400}>
                <div className="prose prose-lg text-slate-600 font-light">
                  <p>
                    Founded on the principles of integrity, excellence, and innovation, EstateLuxe has established itself as the premier destination for luxury properties worldwide.
                  </p>
                  <p className="mt-4">
                    Our mission is to connect discerning clients with the world's most extraordinary properties while delivering personalized, white-glove service at every touchpoint. We don't just sell homes; we curate lifestyles.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={600}>
                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100 mt-8">
                  <div>
                    <h4 className="font-serif text-3xl font-bold text-slate-900">20+</h4>
                    <p className="text-sm text-slate-500 mt-1 uppercase tracking-wider">Years of Excellence</p>
                  </div>
                  <div>
                    <h4 className="font-serif text-3xl font-bold text-slate-900">$2B+</h4>
                    <p className="text-sm text-slate-500 mt-1 uppercase tracking-wider">Property Value Sold</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. CORE VALUES (Grid) */}
      <Section className="bg-slate-900 text-white relative overflow-hidden">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        
        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <FadeIn>
              <h2 className="font-serif text-3xl md:text-4xl mb-6">The EstateLuxe Standard</h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
              <p className="mt-6 text-slate-400 font-light text-lg">
                We hold ourselves to the highest standards in the industry, ensuring that every transaction is handled with precision and care.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                icon: <Shield className="w-8 h-8 text-amber-400" />,
                title: "Unwavering Integrity",
                desc: "Transparency is the bedrock of our business. We operate with complete honesty, protecting your interests above all else."
              },
              {
                icon: <Star className="w-8 h-8 text-amber-400" />,
                title: "Excellence in Detail",
                desc: "From architectural history to neighborhood nuances, our agents possess deep knowledge that translates into value for you."
              },
              {
                icon: <Users className="w-8 h-8 text-amber-400" />,
                title: "Client-Centric Focus",
                desc: "We limit the number of clients we take on to ensure you receive undivided attention and immediate responsiveness."
              }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 50}>
                <div className="bg-white/5 p-8 border border-white/10 hover:border-amber-500/50 transition-colors duration-300 group">
                  <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-serif font-medium mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. TEAM SPOTLIGHT */}
      <Section className="bg-slate-50">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <span className="text-amber-600 font-semibold tracking-widest text-xs uppercase">Our Leadership</span>
              <h2 className="font-serif text-4xl mt-3 text-slate-900">Architects of your Dreams</h2>
            </div>
            <Link to={'/agents'} className="hidden md:flex items-center gap-2 text-slate-900 font-medium hover:text-amber-600 transition-colors mt-6 md:mt-0">
              View All Agents <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Eleanor Sterling",
                role: "Founder & CEO",
                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop"
              },
              {
                name: "Marcus Thorne",
                role: "Head of Acquisitions",
                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop"
              },
              {
                name: "Sarah Jenkins",
                role: "Senior Broker",
                img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
              },
              {
                name: "David Chen",
                role: "International Liaison",
                img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((person, idx) => (
              <FadeIn key={idx} delay={idx * 50}>
                <div className="group relative overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={person.img} 
                      alt={person.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6 pt-20 translate-y-2 group-hover:translate-y-0 transition-transform">
                    <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{person.role}</p>
                    <h3 className="text-white font-serif text-xl">{person.name}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. LOCATIONS / GLOBAL PRESENCE */}
      <Section className="bg-white py-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-slate-900 text-white p-12 md:p-24 flex flex-col justify-center">
            <FadeIn>
              <MapPin className="w-10 h-10 text-amber-500 mb-6" />
              <h2 className="font-serif text-4xl mb-6">Global Presence, <br/>Local Expertise.</h2>
              <p className="text-slate-400 font-light text-lg mb-8 max-w-md">
                With offices in New York, London, Dubai, and Singapore, we offer a seamless cross-border experience for international investors and expatriates.
              </p>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 font-serif text-lg">
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> New York</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> Los Angeles</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> London</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> Paris</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> Dubai</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div> Singapore</span>
              </div>
            </FadeIn>
          </div>
          <div className="relative h-[400px] md:h-auto">
             <img 
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
               alt="Skyscrapers"
               className="absolute inset-0 w-full h-full object-cover"
             />
          </div>
        </div>
      </Section>

      {/* 6. CTA SECTION */}
      <Section className="bg-amber-50">
        <Container className="text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-6">Ready to find your sanctuary?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-10 font-light">
              Whether you are looking to acquire a new property or list your current estate, our team is ready to provide the expertise you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
                Contact an Agent
              </button>
              <button className="px-8 py-4 bg-transparent border border-slate-300 text-slate-900 font-medium hover:bg-white hover:border-slate-400 transition-all">
                View Exclusive Listings
              </button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </div>
  );
};

export default About;