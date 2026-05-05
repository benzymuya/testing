import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-primary">
                Dalwa<span className="text-foreground">Travel</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Penyelenggara Perjalanan Ibadah Umroh dan Haji Khusus resmi yang telah dipercaya mendampingi ribuan jamaah ke Tanah Suci.
            </p>
            <div className="mt-2 text-sm font-semibold text-foreground/90 p-3 bg-secondary/30 rounded-lg inline-block w-fit">
              Izin Kemenag RI No: D/123/2022
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-lg">Layanan Kami</h3>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li><Link href="/paket" className="hover:text-primary transition-colors">Umroh Reguler</Link></li>
              <li><Link href="/paket" className="hover:text-primary transition-colors">Umroh Plus Madinah</Link></li>
              <li><Link href="/paket" className="hover:text-primary transition-colors">Haji Khusus</Link></li>
              <li><Link href="/paket" className="hover:text-primary transition-colors">Haji Furoda</Link></li>
              <li><Link href="/paket" className="hover:text-primary transition-colors">Badal Umroh</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-lg">Perusahaan</h3>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li><Link href="/tentang" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link href="/tentang" className="hover:text-primary transition-colors">Legalitas</Link></li>
              <li><Link href="/tentang" className="hover:text-primary transition-colors">Tim Kami</Link></li>
              <li><Link href="/tentang" className="hover:text-primary transition-colors">Galeri Jamaah</Link></li>
              <li><Link href="/tentang" className="hover:text-primary transition-colors">Testimoni</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-lg">Hubungi Kami</h3>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Jl. Jend. Sudirman No. Kav 21, Kuningan, Jakarta Selatan, DKI Jakarta 12920</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+62 811-2233-4455</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@dalwatravel.co.id</span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="p-2 bg-secondary/50 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-secondary/50 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-secondary/50 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Dalwa Travel. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-primary transition-colors">Syarat & Ketentuan</Link>
            <Link href="/" className="hover:text-primary transition-colors">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
