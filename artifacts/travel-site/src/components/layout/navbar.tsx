import { Link } from "wouter";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/paket", label: "Paket" },
    { href: "/tentang", label: "Tentang Kami" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl font-bold tracking-tight text-primary group-hover:text-primary/90 transition-colors">
              Dalwa<span className="text-foreground">Travel</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:+6281122334455" className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>+62 811-2233-4455</span>
              </a>
              <Button data-testid="button-nav-contact">
                Hubungi Kami
              </Button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground/80"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-h-[400px] py-4" : "max-h-0 py-0 border-transparent"
        )}
      >
        <div className="container mx-auto px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2 border-b border-border/50"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-4">
            <a href="tel:+6281122334455" className="flex items-center gap-2 text-base font-medium text-foreground/80">
              <Phone className="w-5 h-5" />
              <span>+62 811-2233-4455</span>
            </a>
            <Button className="w-full" data-testid="button-mobile-nav-contact">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
