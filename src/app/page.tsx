import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight, Heart, Users, MessageSquare } from "lucide-react";
import HeroScrubber from "@/components/HeroScrubber";
import LivePrayerTimes from "@/components/LivePrayerTimes";
import { musholaData } from "@/config/musholaData";

export default function Home() {
  // Take first 3 agendas
  const recentAgendas = musholaData.agendas.slice(0, 3);

  return (
    <div className="relative bg-slate-50 min-h-screen">
      {/* 1. Hero Section & GSAP Scrubber */}
      <section className="relative w-full">
        <HeroScrubber />
      </section>

      {/* 2. Live Prayer Times Widget (Overlaps the Hero section) */}
      <section className="relative pb-16">
        <LivePrayerTimes />
      </section>

      {/* 3. Quick Action Strips */}
      <section className="py-8 bg-white border-y border-slate-100 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/infaq"
              className="flex items-center p-5 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-emerald-600/10">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <div className="ml-4">
                <h4 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
                  Infaq & Sedekah Online
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Salurkan donasi terbaik Anda secara praktis
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600 ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/galeri#lokasi"
              className="flex items-center p-5 rounded-2xl bg-amber-50 hover:bg-amber-100/80 border border-amber-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-white shrink-0 shadow-md shadow-amber-500/10">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="ml-4">
                <h4 className="font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                  Petunjuk Lokasi & Map
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Kunjungi lokasi kami di Google Maps
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-amber-600 ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/profil"
              className="flex items-center p-5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-white shrink-0 shadow-md">
                <Users className="w-5 h-5" />
              </div>
              <div className="ml-4">
                <h4 className="font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                  Program & Kegiatan
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Ikuti jadwal kajian dan program sosial kami
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Welcome Intro Section */}
      <section className="relative py-28 overflow-hidden bg-slate-950 text-white">
        {/* Background Image (Last frame of Mushola) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105 select-none pointer-events-none"
          style={{ backgroundImage: "url('/image/vid_099.jpg')" }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950 z-0 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-300 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20 backdrop-blur-sm">
            Tentang Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-6 drop-shadow-sm">
            Membangun Ukhuwah Islamiyah Bersama {musholaData.name}
          </h2>
          <p className="text-slate-200 leading-relaxed text-base sm:text-lg mt-6 drop-shadow-sm max-w-3xl mx-auto">
            Kami percaya bahwa memakmurkan mushola adalah tanggung jawab bersama. Melalui program pembinaan spiritual (kajian ilmu hadits &amp; Al-qur&apos;an), bimbingan anak (TPQ), serta bakti sosial lingkungan, kami berkomitmen untuk mewujudkan masyarakat madani yang bertaqwa.
          </p>
          <div className="mt-10 flex justify-center space-x-4">
            <Link href="/profil" className="btn-primary text-sm shadow-lg shadow-emerald-900/30">
              Profil Selengkapnya
            </Link>
            <Link
              href={`https://wa.me/${musholaData.whatsappNumber}`}
              target="_blank"
              className="inline-flex items-center space-x-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm text-sm backdrop-blur-md"
            >
              <MessageSquare className="w-4 h-4 text-emerald-300" />
              <span>Hubungi Pengurus</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Agenda & Pengumuman Terbaru */}
      <section className="py-20 bg-slate-100/50 border-t border-slate-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Agenda Mendatang
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Kegiatan & Pengumuman Terbaru
              </h2>
            </div>
            <Link
              href="/profil"
              className="inline-flex items-center space-x-1.5 text-emerald-600 hover:text-emerald-700 font-bold text-sm mt-4 md:mt-0 group"
            >
              <span>Lihat Semua Program</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentAgendas.map((agenda) => (
              <div
                key={agenda.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/50 shadow-xl shadow-slate-100/30 flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider self-start border border-emerald-100">
                  Agenda Mushola
                </span>
                
                <h3 className="text-lg font-bold text-slate-800 mt-4 leading-snug line-clamp-2 min-h-[3.5rem]">
                  {agenda.title}
                </h3>
                
                <p className="text-slate-500 text-sm mt-2 leading-relaxed line-clamp-3 mb-6">
                  {agenda.description}
                </p>

                <div className="mt-auto pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-500 font-semibold">
                  <div className="flex items-center space-x-2.5">
                    <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{agenda.date}</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{agenda.time}</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">{agenda.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
