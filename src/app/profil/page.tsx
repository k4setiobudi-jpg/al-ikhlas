"use client";

import React from "react";
import * as Icons from "lucide-react";
import { musholaData } from "@/config/musholaData";

// Helper component to render icons dynamically from config names
const DynamicLucideIcon = ({ name, className }: { name: string; className?: string }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) {
    // Return a default icon if not found
    return <Icons.HelpCircle className={className} />;
  }
  return <IconComponent className={className} />;
};

export default function ProfilPage() {
  const programs = musholaData.programs;
  const facilities = musholaData.facilities;
  const dkmList = musholaData.dkmList;

  // Filter programs based on category
  const kajianPrograms = programs.filter(p => p.category === "Kajian");
  const pendidikanPrograms = programs.filter(p => p.category === "Pendidikan");
  const sosialPrograms = programs.filter(p => p.category === "Sosial");

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20">
      {/* Page Header banner */}
      <section className="relative py-16 bg-slate-900 overflow-hidden text-center mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 z-10">
          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm">
            Tentang Kami & Aktivitas
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight drop-shadow-md">
            Profil & Kegiatan
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed font-medium">
            Mengenal lebih dekat struktur organisasi, fasilitas pendukung ibadah, dan agenda kegiatan syiar di {musholaData.name}.
          </p>
        </div>
      </section>

      {/* 1. Vision & Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Vision card */}
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-emerald-500/10 flex flex-col justify-between">
            <div>
              <span className="w-12 h-12 rounded-2xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 mb-6 font-bold shadow-sm">
                V
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Visi Kami
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
                {"\"Menjadi pusat pembinaan keimanan, penyebaran sunnah yang bersandar pada nilai Al-Qur'an dan Hadits, serta motor penggerak kepedulian sosial guna mewujudkan masyarakat sekitar yang bertauhid dan berakhlak mulia.\""}
              </p>
            </div>
            <div className="border-t border-slate-200/50 pt-6 mt-8 flex items-center space-x-2 text-emerald-600 text-xs font-bold tracking-wider uppercase">
              <span>Menebar Sunnah</span>
              <span>•</span>
              <span>Membina Umat</span>
            </div>
          </div>

          {/* Mission card */}
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-amber-500/10 flex flex-col justify-between">
            <div>
              <span className="w-12 h-12 rounded-2xl bg-amber-100/80 flex items-center justify-center text-amber-600 mb-6 font-bold shadow-sm">
                M
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Misi Kami
              </h2>
              <ul className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                <li className="flex items-start">
                  <span className="text-emerald-600 font-extrabold mr-3">1.</span>
                  <span>Menyelenggarakan ibadah sholat berjamaah lima waktu dengan tertib, nyaman, dan khusyuk.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 font-extrabold mr-3">2.</span>
                  <span>Mengadakan majelis ta&apos;lim, kajian ilmiah berkala untuk memperkuat tauhid dan pemahaman sunnah Nabi.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 font-extrabold mr-3">3.</span>
                  <span>Membina generasi muda melalui TPQ dan remaja mushola yang cinta Al-Qur&apos;an.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 font-extrabold mr-3">4.</span>
                  <span>Menyalurkan kepedulian sosial secara amanah bagi warga pra-sejahtera di lingkungan sekitar.</span>
                </li>
              </ul>
            </div>
            <div className="border-t border-slate-200/50 pt-6 mt-8 flex items-center space-x-2 text-amber-600 text-xs font-bold tracking-wider uppercase">
              <span>Amanah</span>
              <span>•</span>
              <span>Transparan</span>
              <span>•</span>
              <span>Peduli</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Structured Programs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            Jadwal Rutin
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Program & Kegiatan Dakwah
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-lg mx-auto">
            Kegiatan rutin mingguan dan bulanan yang diselenggarakan oleh Pengurus untuk memakmurkan masjid.
          </p>
        </div>

        {/* 3 Categories columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Category 1: Kajian Keislaman */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              <span>Kajian Keislaman</span>
            </h3>
            {kajianPrograms.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-lg shadow-slate-100/30 hover:border-emerald-500/20 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center space-x-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <DynamicLucideIcon name={prog.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800 line-clamp-1">{prog.title}</h4>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">{prog.schedule}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {prog.description}
                </p>
                {prog.speaker && (
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[11px] text-slate-400 font-semibold">
                    Pemateri: <span className="text-slate-600">{prog.speaker}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Category 2: Pendidikan Anak */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
              <span>Pendidikan & Generasi</span>
            </h3>
            {pendidikanPrograms.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-lg shadow-slate-100/30 hover:border-blue-500/20 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center space-x-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <DynamicLucideIcon name={prog.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800 line-clamp-1">{prog.title}</h4>
                    <span className="text-[10px] text-blue-600 font-bold block mt-0.5">{prog.schedule}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {prog.description}
                </p>
                {prog.speaker && (
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[11px] text-slate-400 font-semibold">
                    Pengajar: <span className="text-slate-600">{prog.speaker}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Category 3: Sosial Masyarakat */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 bg-purple-500 rounded-full" />
              <span>Sosial & Kesehatan</span>
            </h3>
            {sosialPrograms.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-lg shadow-slate-100/30 hover:border-purple-500/20 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center space-x-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <DynamicLucideIcon name={prog.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800 line-clamp-1">{prog.title}</h4>
                    <span className="text-[10px] text-purple-600 font-bold block mt-0.5">{prog.schedule}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {prog.description}
                </p>
                {prog.speaker && (
                  <div className="mt-4 pt-3 border-t border-slate-50 text-[11px] text-slate-400 font-semibold">
                    Petugas: <span className="text-slate-600">{prog.speaker}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DKM Structure Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            Susunan Pengurus
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Struktur Organisasi
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-lg mx-auto">
            Amanah kepengurusan Mushola Al-Ikhlas Periode Bakti 2025 - 2028.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {dkmList.map((dkm, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md shadow-slate-100/50 flex flex-col items-center text-center w-60 hover:shadow-xl hover:scale-[1.02] transition-all"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-emerald-500/20 bg-emerald-50 shadow-inner flex items-center justify-center">
                {dkm.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={dkm.photo}
                    alt={dkm.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Icons.User className="w-10 h-10 text-emerald-700/60" aria-label={dkm.name} />
                )}
              </div>
              <h4 className="font-bold text-slate-800 line-clamp-1">{dkm.name}</h4>
              <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider mt-1.5">
                {dkm.role}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Facilities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 to-emerald-900" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <span className="text-xs text-emerald-300 font-bold uppercase tracking-widest bg-emerald-800/50 px-3.5 py-1.5 rounded-full border border-emerald-700/30 backdrop-blur-sm">
                Prasarana Ibadah
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-4 text-white">
                Fasilitas Mushola
              </h2>
              <p className="text-emerald-100/70 text-xs sm:text-sm mt-2 max-w-md mx-auto">
                Fasilitas pendukung kelancaran ibadah jamaah pria, wanita, serta pengajaran anak.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {facilities.map((fac) => (
                <div
                  key={fac.id}
                  className="bg-emerald-950/40 border border-emerald-800/40 rounded-2xl pt-8 pb-6 px-6 backdrop-blur-sm hover:border-emerald-600/35 transition-colors flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-800/50 text-amber-400 flex items-center justify-center mb-4">
                    <DynamicLucideIcon name={fac.icon} className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-white mb-2">{fac.name}</h4>
                  <p className="text-xs text-emerald-100/60 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
