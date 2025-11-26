import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
                <span className="text-primary font-serif font-bold text-xl">E</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                ESTATE<span className="text-accent">LUXE</span>
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Redefining luxury real estate with an exclusive portfolio of the world's most extraordinary properties. Experience the pinnacle of living.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-white/60 hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/60 hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/60 hover:text-accent transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-white/60 hover:text-accent transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link to="/properties" className="hover:text-accent transition-colors">Find a Home</Link></li>
              <li><Link to="/agents" className="hover:text-accent transition-colors">Our Agents</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">Why Choose Us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Support</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Properties</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link to="#" className="hover:text-accent transition-colors">Luxury Villas</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Modern Apartments</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Penthouse Suites</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Waterfront Homes</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Commercial Spaces</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>123 Luxury Lane, Beverly Hills,<br />CA 90210, United States</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>contact@estateluxe.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} EstateLuxe. All rights reserved.</p>
          <p>Designed with precision & elegance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
