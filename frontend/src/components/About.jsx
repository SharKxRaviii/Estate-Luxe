import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute right-0 top-0 w-1/2 h-full bg-accent transform -skew-x-12 translate-x-20" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Redefining Luxury Real Estate</h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Founded on the principles of integrity, excellence, and innovation, EstateLuxe has established itself as the premier destination for luxury properties worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-4xl font-bold text-primary">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To provide an exceptional real estate experience that exceeds expectations. We believe that luxury is not just a price point, but a level of service. Our mission is to connect discerning clients with the world's most extraordinary properties while delivering personalized, white-glove service at every touchpoint.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h3 className="text-4xl font-serif font-bold text-accent mb-2">20+</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h3 className="text-4xl font-serif font-bold text-accent mb-2">$2B+</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Sales Volume</p>
                </div>
                <div>
                  <h3 className="text-4xl font-serif font-bold text-accent mb-2">500+</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Happy Clients</p>
                </div>
                <div>
                  <h3 className="text-4xl font-serif font-bold text-accent mb-2">50+</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Awards Won</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
                alt="Office" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/30 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">Join Our Exclusive Network</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Whether you are looking to buy, sell, or invest, our team is ready to assist you.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
