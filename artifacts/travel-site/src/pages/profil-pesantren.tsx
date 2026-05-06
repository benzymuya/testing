import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookOpen, Users, Building2, GraduationCap } from "lucide-react";
import akademikKelas from "@assets/iaidalwagelar-2_1778041142181.jpg";
import akademikWisuda from "@assets/DSC03516-1600x800-1_1778041142183.webp";
import akademikSantri1 from "@assets/untitled-2-1600x800-1-ragshxwxqzfdygypm2z7y7l3rd78pb43jjs24ug_1778041142184.webp";
import akademikSantri2 from "@assets/IMG_8525.jpg_1_1778041142185.jpeg";

export default function ProfilPesantren() {
  const visi = [
    "Menjadi lembaga pendidikan Islam/pondok pesantren sebagai pusat pemantapan akidah, pengembangan ilmu, amal dan akhlaq yang mulia dalam sendi-sendi kehidupan masyarakat.",
    "Menjadi lembaga pendidikan Islam/pondok pesantren yang dibangun atas dasar komitmen yang kokoh dalam upaya mengembangkan kehidupan yang disinari oleh ajaran Islam dengan faham Ahlussunnah Waljamaah.",
    "Menjadi lembaga pendidikan Islam/pondok pesantren alternatif dalam pembinaan generasi muda dan ummat Islam dengan system pendidikan terpadu.",
  ];

  const misi = [
    "Membina dan mengantarkan generasi muda Islam (santri) memiliki keimanan yang kuat/tangguh, berilmu tinggi (faqih fiddin) serta berkepribadian yang baik dan mulia (berakhlaqul karimah).",
    "Memberikan keteladanan dalam kehidupan atas dasar nilai Islam dan budaya luhur bangsa Indonesia.",
    "Membekali santri dengan berbagai disiplin ilmu pengetahuan/teknologi, dan keterampilan sehingga mampu menghadapi/mengatasi perkembangan global.",
    "Mengantarkan santri/generasi muda Islam menjadi kader-kader da'wah yang mampu menyelesaikan problematika ummat dan dapat membawa masyarakat sekitarnya ke arah yang lebih baik dan maju.",
    "Mempersiapkan generasi muda Islam (santri) menjadi generasi penerus estafet kepemimpinan ummat dan bangsa yang berwawasan luas, kritis dan menjadi SDM yang berkualitas.",
    "Tujuan dari segala tujuan adalah semata-mata melaksanakan perintah Allah SWT dengan senantiasa mengharap hidayah dan ridha-Nya.",
  ];

  const stats = [
    { icon: <Users className="w-8 h-8 text-primary" />, value: "17.000+", label: "Santri Putra & Putri" },
    { icon: <Building2 className="w-8 h-8 text-primary" />, value: "4", label: "Kampus" },
    { icon: <GraduationCap className="w-8 h-8 text-primary" />, value: "S1 – S3", label: "Program Akademik" },
    { icon: <BookOpen className="w-8 h-8 text-primary" />, value: "1981", label: "Tahun Berdiri" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-card border-b border-border/50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Mengenal Lebih Dekat</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Profil <span className="text-primary italic">Pesantren</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Pondok Pesantren Darullughah Wadda'wah (Dalwa) — lembaga pendidikan Islam terkemuka di Jawa Timur yang menjadi fondasi pelayanan Dalwa Tours & Travel.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border"
              >
                <div className="mb-3 p-3 bg-primary/10 rounded-full">{s.icon}</div>
                <div className="font-serif text-2xl font-bold text-primary mb-1">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Akademik Gallery */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Program Akademik S1 – S3</h2>
            <p className="text-muted-foreground">Institut Agama Islam Darullughah Wadda'wah (IAI Dalwa) dengan jenjang pendidikan tinggi S1, S2, dan S3</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
            {[
              { src: akademikWisuda, alt: "Wisuda mahasiswa IAI Dalwa" },
              { src: akademikSantri1, alt: "Santri program akademik Dalwa" },
              { src: akademikKelas, alt: "Kegiatan perkuliahan IAI Dalwa" },
              { src: akademikSantri2, alt: "Santri program studi Dalwa" },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="overflow-hidden rounded-2xl border border-border shadow-sm aspect-video"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6">Sejarah Singkat</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Pondok Pesantren Dalwa Bangil Pasuruan merupakan salah satu pondok pesantren ternama di Jawa Timur.
                Pondok Pesantren Dalwa ini didirikan oleh <span className="font-semibold text-foreground">Al Habib Hasan Baharun</span> pada tahun <span className="font-semibold text-foreground">1981</span>.
              </p>
              <p>
                Awalnya pondok pesantren ini hanya sebuah rumah kontrakan, kemudian semakin tahun berkembang pesat sampai sekarang telah memiliki <span className="font-semibold text-foreground">17.000+ santri putra dan putri</span> dan telah memiliki <span className="font-semibold text-foreground">4 kampus</span> serta program S2 dan S3.
              </p>
              <p>
                <span className="font-semibold text-foreground">Dalwa</span> sendiri merupakan singkatan dari <span className="font-semibold text-foreground">Darullughoh Wadda'wah</span> yang artinya <em>"tempat persemaian bahasa dan da'wah"</em>. Dalam pembangunannya, Pondok Pesantren Dalwa ini memiliki visi dan misi yang dipegang erat hingga saat ini.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-3xl">
          {/* Visi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">Visi</h2>
            <p className="text-sm text-muted-foreground mb-6">Pondok Pesantren Darullughah Wadda'wah</p>
            <div className="space-y-4">
              {visi.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Misi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">Misi / Tujuan</h2>
            <p className="text-sm text-muted-foreground mb-6">Pondok Pesantren Darullughah Wadda'wah</p>
            <div className="space-y-4">
              {misi.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
