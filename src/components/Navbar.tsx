import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Team", path: "/team" },
  { label: "Research", path: "/research" },
  { label: "Publications", path: "/publications" },
  { label: "Collaboration", path: "/collaboration" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        <Link to="/" className="font-serif text-lg font-semibold tracking-tight">
          NERG · IIT KGP
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium transition-colors hover:text-foreground border-b-2 ${
                  isActive ? "border-foreground text-foreground" : "border-transparent text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col px-4 py-2">
            {navLinks.map((link, i) => {
              const isActive = location.pathname === link.path;
              return (
                <div key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 text-sm font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {link.label}
                  </Link>
                  {i < navLinks.length - 1 && <Separator />}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
