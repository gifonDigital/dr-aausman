import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const hashLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#organizations", label: "Organizations" },
  { href: "#contact", label: "Contact" },
];

const pageLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/credentials", label: "Credentials" },
  { href: "/gallery", label: "Gallery" },
  { href: "/thequest", label: "The Quest" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-lg font-bold text-foreground">
          Dr. AA <span className="text-gradient-gold">Usman</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {location.pathname === "/" && hashLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          {pageLinks.map((l) => (
            <Link key={l.href} to={l.href} className={`font-body text-sm transition-colors ${location.pathname === l.href ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border px-6 pb-4">
          {location.pathname === "/" && hashLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-muted-foreground font-body text-sm hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          {pageLinks.map((l) => (
            <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className={`block py-2 font-body text-sm transition-colors ${location.pathname === l.href ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
