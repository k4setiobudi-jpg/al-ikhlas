import Link from "next/link";
import { Mail, Phone, MapPin, Heart } from "lucide-react";
import { musholaData } from "@/config/musholaData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-9.5 h-9.5 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4.5 h-4.5"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  <polygon points="12 2 13 5 16 5 14 7 15 10 12 8 9 10 10 7 8 5 11 5 12 2" className="fill-amber-400 stroke-none" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="font-extrabold text-lg text-white block">
                  {musholaData.name}
                </span>
                <span className="text-xs text-emerald-400 font-medium">
                  Pengurus Mushola Al-Ikhlas
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {musholaData.tagline}. Wadah ukhuwah islamiyah dan pembinaan akhlak berlandaskan Al-Qur&apos;an dan Sunnah.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {musholaData.socials.instagram && (
                <Link
                  href={musholaData.socials.instagram}
                  target="_blank"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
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
                    className="w-4 h-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </Link>
              )}
              {musholaData.socials.youtube && (
                <Link
                  href={musholaData.socials.youtube}
                  target="_blank"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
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
                    className="w-4 h-4"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                    <polygon points="9.7 15 14.5 12.5 9.7 10 9.7 15" className="fill-current stroke-none" />
                  </svg>
                </Link>
              )}
              {musholaData.socials.facebook && (
                <Link
                  href={musholaData.socials.facebook}
                  target="_blank"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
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
                    className="w-4 h-4"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </Link>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 border-l-4 border-emerald-600 pl-3">
              Navigasi Cepat
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="hover:text-emerald-400 transition-colors">
                  Profil & Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/infaq" className="hover:text-emerald-400 transition-colors">
                  Infaq & Laporan Keuangan
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-emerald-400 transition-colors">
                  Galeri & Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-base mb-2 border-l-4 border-emerald-600 pl-3">
              Informasi Kontak
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{musholaData.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>{musholaData.phone}</span>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="block leading-tight">
                  mushola.alikhlas.<br />pucangargotimur@gmail.com
                </span>
              </div>
            </div>
          </div>

          {/* Call to Action Column */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 border-l-4 border-emerald-600 pl-3">
              Infaq & Sedekah
            </h3>
            <p className="text-sm text-slate-400 mb-5 leading-relaxed">
              Salurkan donasi terbaik Anda untuk renovasi sarana prasarana dan operasional kegiatan dakwah kami.
            </p>
            <Link
              href="/infaq"
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-md transition-colors w-full justify-center"
            >
              <Heart className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Infaq Sekarang</span>
            </Link>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>
            &copy; {currentYear} {musholaData.name}. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <p className="flex items-center space-x-1.5">
            <span>Didesain dengan penuh keikhlasan</span>
            <span className="text-emerald-500 font-bold">♥</span>
            <span>oleh Tim IT Pengurus</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
