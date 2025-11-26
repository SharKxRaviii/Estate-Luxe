import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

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

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled || !isHome
          ? "bg-background/95 backdrop-blur-md border-border py-4 shadow-sm"
          : "bg-transparent border-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
            <span className="text-primary-foreground font-serif font-bold text-xl">E</span>
          </div>
          <span className={cn(
            "font-serif text-2xl font-bold tracking-tight",
            isScrolled || !isHome ? "text-foreground" : "text-white"
          )}>
            ESTATE<span className="text-accent">LUXE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent uppercase tracking-wider",
                isScrolled || !isHome ? "text-foreground" : "text-white/90"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant={isScrolled || !isHome ? "outline" : "secondary"} 
            size="sm"
            className={cn(
               isScrolled || !isHome ? "border-primary text-primary hover:bg-primary hover:text-white" : "bg-white/10 text-white border-white/20 hover:bg-white/20"
            )}
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
          <Button 
            size="sm" 
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            List Property
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled || !isHome ? "text-foreground" : "text-white"} />
          ) : (
            <Menu className={isScrolled || !isHome ? "text-foreground" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 shadow-lg animate-accordion-down">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-foreground font-medium py-2 hover:text-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-2">
            <Button variant="outline" className="w-full justify-start">
              <Search className="w-4 h-4 mr-2" /> Search Properties
            </Button>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              List Your Property
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
