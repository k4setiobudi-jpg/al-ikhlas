"use client";

import React, { useState } from "react";
import { MapPin, Clock, Eye } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Lightbox from "@/components/Lightbox";
import { musholaData } from "@/config/musholaData";

export default function GaleriKontakPage() {
  const gallery = musholaData.gallery;

  // Filter category state
  const [activeCategory, setActiveCategory] = useState<"Semua" | "Kajian" | "Renovasi" | "Sosial" | "PHBI">("Semua");

  // Lightbox index state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter gallery items based on category
  const filteredGallery = gallery.filter((item) => {
    if (activeCategory === "Semua") return true;
    return item.category === activeCategory;
  });

  // Lightbox navigation handlers
  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return (prevIndex - 1 + filteredGallery.length) % filteredGallery.length;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return (prevIndex + 1) % filteredGallery.length;
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20">
      {/* Page Header */}
      <section className="relative py-16 bg-slate-900 overflow-hidden text-center mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 z-10">
          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm">
            Dokumentasi & Kontak
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Galeri & Hubungi Kami
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed font-medium">
            Dokumentasi kegiatan Mushola, petunjuk arah lokasi fisik, serta saluran aspirasi jamaah dan masyarakat.
          </p>
        </div>
      </section>

      {/* 1. Interactive Media Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            Klip Dokumentasi
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Galeri Kegiatan Mushola
          </h2>
        </div>

        {/* Filter categories buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {(["Semua", "Kajian", "Renovasi", "Sosial", "PHBI"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null); // Reset lightbox to prevent index drift
              }}
              className={`py-2.5 px-5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/10"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-100/30 hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col h-full"
            >
              <div className="relative h-56 w-full overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Hover overlay and eye icon */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center border border-white/30 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                <span className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md text-white font-bold text-[10px] px-3.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider">
                  {item.category}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between">
                <h4 className="font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h4>
                <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>DOKUMENTASI</span>
                  <span className="font-mono">{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Map Embed & Contact Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Map and details block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-100/40">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Peta & Lokasi
              </span>
              <h3 className="text-xl font-bold text-slate-800 mt-2 mb-6">
                Petunjuk Arah Google Maps
              </h3>

              {/* Map embed frame */}
              <div id="lokasi" className="w-full h-80 rounded-2xl overflow-hidden border border-slate-100 shadow-inner bg-slate-100 relative mb-6">
                <iframe
                  src={musholaData.googleMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mushola Al-Ikhlas Location Map"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

              {/* Address details cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-slate-700">Alamat Lengkap</h5>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">{musholaData.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-slate-700">Waktu Operasional</h5>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Ruang Sholat: Buka 24 Jam
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Layanan Pengurus: 08.00 - 20.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media card */}
            <div className="bg-emerald-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 to-emerald-900" />
              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="font-bold text-lg">Ikuti Media Sosial Kami</h4>
                  <p className="text-xs text-emerald-100/70 mt-1 max-w-sm">
                    Dapatkan rekaman video kajian ba&apos;da Maghrib, dokumentasi foto program, dan info terbaru via media sosial.
                  </p>
                </div>
                
                <div className="flex space-x-3 shrink-0">
                  {musholaData.socials.instagram && (
                    <a
                      href={musholaData.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white text-white hover:text-emerald-900 flex items-center justify-center border border-white/20 transition-all"
                      aria-label="Instagram"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>
                  )}
                  {musholaData.socials.youtube && (
                    <a
                      href={musholaData.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white text-white hover:text-emerald-900 flex items-center justify-center border border-white/20 transition-all"
                      aria-label="Youtube"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5"
                      >
                        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                        <polygon points="9.7 15 14.5 12.5 9.7 10 9.7 15" className="fill-current stroke-none" />
                      </svg>
                    </a>
                  )}
                  {musholaData.socials.facebook && (
                    <a
                      href={musholaData.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white text-white hover:text-emerald-900 flex items-center justify-center border border-white/20 transition-all"
                      aria-label="Facebook"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Form and details block */}
          <div className="lg:col-span-5">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* Lightbox widget */}
      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        imageUrl={lightboxIndex !== null ? filteredGallery[lightboxIndex].imageUrl : ""}
        title={lightboxIndex !== null ? filteredGallery[lightboxIndex].title : ""}
        onPrev={filteredGallery.length > 1 ? handlePrev : undefined}
        onNext={filteredGallery.length > 1 ? handleNext : undefined}
      />
    </div>
  );
}
