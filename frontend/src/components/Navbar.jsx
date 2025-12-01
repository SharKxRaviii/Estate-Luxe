import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";

// Utility function (Tailwind Merge equivalent) for combining class names
const cn = (...classes) => classes.filter(Boolean).join(' ');

// Simplified Button Component (using EstateLuxe theme: Slate/Amber)
const Button = ({ className = "", children, variant = "default", size = "md", ...props }) => {
  const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2";
  
  let sizeClasses = "h-10 px-4 py-2";
  if (size === "sm") sizeClasses = "h-9 px-3";

  let variantClasses = "bg-slate-900 text-white hover:bg-slate-800"; // default
  if (variant === "outline") {
    variantClasses = "border border-slate-400 text-slate-700 bg-transparent hover:bg-slate-50 hover:text-slate-900";
  } else if (variant === "accent") {
    variantClasses = "bg-amber-600 text-white hover:bg-amber-700 shadow-md shadow-amber-500/30";
  }
  
  return (
    <button className={cn(baseClasses, sizeClasses, variantClasses, className)} {...props}>
      {children}
    </button>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // Set the "Home" detection based on the path
  const isHome = location.pathname === "/" || location.pathname === ""; 
  
  // Logic to determine if the Navbar should use the solid background style
  const useSolidStyle = isScrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "Agents", path: "/agents" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];
  
  const linkBaseClasses = "text-sm font-medium transition-colors hover:text-amber-600 uppercase tracking-wider py-1";

  // Note: mobileLinkClasses is simplified, colors and weight are applied in the map for active/inactive state clarity
  const mobileLinkClasses = "py-3 border-b border-slate-100/70 block w-full text-left px-6 transition-colors hover:bg-slate-50"; 

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        // Solid Style (Scrolled or Not Home)
        useSolidStyle
          ? "bg-white/95 backdrop-blur-md border-slate-200 py-3 shadow-lg"
          // Transparent Style (Home Top)
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between h-12">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          {/* Logo Icon (Slate background with White/Amber 'E') */}
          <div className={cn(
            "w-8 h-8 flex items-center justify-center rounded-md transition-colors duration-300",
            useSolidStyle ? "bg-slate-900" : "bg-white"
          )}>
            <span className={cn(
                "font-serif font-bold text-xl transition-colors duration-300",
                useSolidStyle ? "text-white" : "text-slate-900"
            )}>E</span>
          </div>

          {/* Logo Text */}
          <span className={cn(
            "font-serif text-2xl font-bold tracking-tight transition-colors duration-300",
            useSolidStyle ? "text-slate-900" : "text-white"
          )}>
            ESTATE<span className="text-amber-600">LUXE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                linkBaseClasses,
                // Apply font weight based on active state
                location.pathname === link.path ? "font-bold" : "font-medium", 
                
                // Conditional colors based on solid style AND active state
                useSolidStyle 
                  ? location.pathname === link.path 
                    ? "text-amber-600" // Solid & Active: Amber Accent
                    : "text-slate-700 hover:text-amber-600" // Solid & Inactive: Dark Gray
                  : location.pathname === link.path
                    ? "text-amber-300" // Transparent & Active: Light Amber
                    : "text-white/90 hover:text-amber-300" // Transparent & Inactive: White/90
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant={useSolidStyle ? "outline" : "accent"} 
            size="sm"
            className={cn(
               // When transparent, show white text on amber button
               !useSolidStyle ? "bg-amber-600 text-white hover:bg-amber-700" : "border-slate-300 text-slate-700 hover:bg-slate-50"
            )}
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
          <Button 
            size="sm" 
            variant="accent"
            className={cn(
               // Only show the secondary button when scrolled or on subpages for a cleaner look
               !useSolidStyle && "hidden lg:inline-flex", 
               "bg-slate-900 text-white hover:bg-slate-800"
            )}
          >
            List Property
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? (
            <X className={useSolidStyle ? "text-slate-900" : "text-white"} size={28} />
          ) : (
            <Menu className={useSolidStyle ? "text-slate-900" : "text-white"} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu Content */}
      <div 
        className={cn(
          "md:hidden absolute left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-200 overflow-hidden transition-max-height duration-500 ease-in-out",
          isMobileMenuOpen ? "max-h-96 opacity-100 pt-2 pb-4 shadow-xl" : "max-h-0 opacity-0"
        )}
        style={{ transitionProperty: 'max-height, opacity' }}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              // Combine classes for active/inactive state and structure
              className={cn(
                mobileLinkClasses, 
                location.pathname === link.path 
                  ? "text-amber-600 font-extrabold" // Active link is bold and amber
                  : "text-slate-700 font-medium" // Inactive link is medium weight and slate
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-3 border-t border-slate-100 px-6">
            <Button variant="outline" className="w-full justify-start text-slate-700 border-slate-300 hover:bg-slate-50" onClick={() => setIsMobileMenuOpen(false)}>
              <Search className="w-4 h-4 mr-2" /> Search Properties
            </Button>
            <Button variant="accent" className="w-full bg-slate-900 hover:bg-slate-800 text-white" onClick={() => setIsMobileMenuOpen(false)}>
              List Your Property
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;