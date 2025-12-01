import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

// The Footer component uses the EstateLuxe theme:
// Primary/Background: Slate (bg-slate-900, text-white)
// Accent: Amber (text-amber-600)
const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 font-sans">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-md transition-colors duration-300 group-hover:bg-amber-600">
                <span className="text-slate-900 font-serif font-bold text-xl group-hover:text-white transition-colors duration-300">E</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                ESTATE<span className="text-amber-600">LUXE</span>
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed font-light">
              Redefining luxury real estate with an exclusive portfolio of the world's most extraordinary properties. Experience the pinnacle of living.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-white/60 hover:text-amber-600 transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="text-white/60 hover:text-amber-600 transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="text-white/60 hover:text-amber-600 transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" className="text-white/60 hover:text-amber-600 transition-colors" aria-label="LinkedIn"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/properties" className="hover:text-amber-600 transition-colors">Find a Home</Link></li>
              <li><Link to="/agents" className="hover:text-amber-600 transition-colors">Our Agents</Link></li>
              <li><Link to="/about" className="hover:text-amber-600 transition-colors">Why Choose Us</Link></li>
              <li><Link to="/contact" className="hover:text-amber-600 transition-colors">Contact Support</Link></li>
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-white">Featured Collections</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Luxury Villas</Link></li>
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Modern Apartments</Link></li>
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Penthouse Suites</Link></li>
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Waterfront Homes</Link></li>
              <li><Link to="#" className="hover:text-amber-600 transition-colors">Commercial Spaces</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-white">Connect</h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span>123 Luxury Lane, Beverly Hills,<br />CA 90210, United States</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-600 shrink-0" />
                <a href="tel:+15551234567" className="hover:text-amber-600 transition-colors">+1 (555) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-600 shrink-0" />
                <a href="mailto:contact@estateluxe.com" className="hover:text-amber-600 transition-colors">contact@estateluxe.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Branding */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} EstateLuxe. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span className="font-serif text-white">ESTATE</span><span className="text-amber-600">LUXE</span>
            <span className="ml-1"> | Designed with precision & elegance.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;