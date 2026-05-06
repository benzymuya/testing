import { Link } from "wouter";
import { Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import dalwaLogo from "@assets/dalwa_1778004125175.jpg";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Beranda", external: false },
    { href: "/tentang", label: "Tentang Kami", external: false },
    { href: "/profil-pesantren", label: "Profil Pesantren", external: false },
    { href: "https://dalwaberita.com/category/pondok-pesantren/", label: "Berita Dalwa", external: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center group shrink-0 mr-8">
            <img src={dalwaLogo} alt="Dalwa Tours & Travel" className="h-20 w-auto object-contain rounded-sm" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Button data-testid="button-nav-contact" asChild className="bg-green-600 hover:bg-green-700 text-white">
                <a href="https://wa.me/6285162778681" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat WhatsApp
                </a>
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
          "md:hidden absolute top-24 left-0 right-0 bg-background border-b border-border transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-h-[400px] py-4" : "max-h-0 py-0 border-transparent"
        )}
      >
        <div className="container mx-auto px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2 border-b border-border/50"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2 border-b border-border/50"
              >
                {link.label}
              </Link>
            )
          ))}
          <div className="pt-4 flex flex-col gap-4">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white" asChild data-testid="button-mobile-nav-contact">
              <a href="https://wa.me/6285162778681" target="_blank" rel="noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
