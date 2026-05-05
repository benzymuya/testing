import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ShieldCheck, Award, HeartHandshake, History } from "lucide-react";

export default function Tentang() {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Amanah",
      description: "Menjalankan setiap kepercayaan jamaah dengan penuh tanggung jawab dan integritas tinggi."
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Profesional",
      description: "Memberikan standar pelayanan yang terbaik dan berkualitas dalam setiap detail perjalanan."
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-primary" />,
      title: "Kekeluargaan",
      description: "Melayani jamaah dengan sepenuh hati layaknya melayani keluarga sendiri."
    },
    {
      icon: <History className="w-8 h-8 text-primary" />,
      title: "Berpengalaman",
      description: "Lebih dari 15 tahun mendampingi puluhan ribu jamaah ke Tanah Suci."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 bg-card border-b border-border/50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/makkah-aerial.png')] opacity-5 mix-blend-overlay bg-cover bg-center" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-primary font-medium tracking-widest uppercase mb-4 block">Tentang Dalwa Tours & Travel</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Mendampingi <span className="text-primary italic">Perjalanan Suci</span> Anda Sejak 2008</h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Kisah Perjalanan Kami</h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Dalwa Tours & Travel didirikan pada tahun 2008 berawal dari sebuah niat tulus untuk memfasilitasi umat Islam di Indonesia dalam menunaikan ibadah Umroh dan Haji dengan nyaman, aman, dan sesuai sunnah.
                  </p>
                  <p>
                    Berawal dari melayani jamaah di tingkat lokal, Alhamdulillah atas izin Allah SWT dan kepercayaan jamaah, Dalwa Tours & Travel terus berkembang dan kini telah melayani puluhan ribu jamaah dari seluruh pelosok Nusantara.
                  </p>
                  <p>
                    Kami meyakini bahwa perjalanan ibadah ke Tanah Suci bukan sekadar perjalanan fisik, melainkan perjalanan spiritual yang sangat personal. Oleh karena itu, kami berkomitmen untuk selalu hadir memberikan pelayanan terbaik dan bimbingan ibadah yang komprehensif.
                  </p>
                </div>
              </motion.div>
            </div>
            
            <div className="w-full lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <img src="/images/happy-pilgrims.png" alt="Jamaah" className="w-full aspect-square object-cover rounded-2xl" />
                  <div className="bg-card p-6 rounded-2xl border border-border">
                    <div className="text-4xl font-bold text-primary mb-2">15+</div>
                    <div className="text-muted-foreground font-medium">Tahun Pengalaman</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-primary p-6 rounded-2xl text-primary-foreground">
                    <div className="text-4xl font-bold mb-2">10k+</div>
                    <div className="font-medium opacity-90">Jamaah Berangkat</div>
                  </div>
                  <img src="/images/tawaf.png" alt="Tawaf" className="w-full aspect-square object-cover rounded-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Nilai-Nilai Perusahaan</h2>
            <p className="text-lg text-muted-foreground">Pondasi yang menjadi landasan kami dalam melayani setiap tamu Allah.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background p-8 rounded-2xl border border-border text-center hover:border-primary/50 transition-colors"
              >
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  {val.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legalitas Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-secondary/30 border border-border rounded-3xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-8 border border-border shadow-sm">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Legalitas & Sertifikasi Resmi</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Dalwa Tours & Travel merupakan Biro Perjalanan Wisata (BPW) yang telah terdaftar resmi dan memiliki izin sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU) dan Penyelenggara Ibadah Haji Khusus (PIHK) dari Kementerian Agama Republik Indonesia.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4 text-left">
              <div className="bg-background px-6 py-4 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-1">Izin PPIU (Umroh)</div>
                <div className="font-bold text-lg text-primary">No. D/123/2022</div>
              </div>
              <div className="bg-background px-6 py-4 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-1">Izin PIHK (Haji)</div>
                <div className="font-bold text-lg text-primary">No. D/456/2022</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
