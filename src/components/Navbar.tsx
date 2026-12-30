"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart, MessageSquare } from "lucide-react";
import { musholaData } from "@/config/musholaData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Profil & Kegiatan", href: "/profil" },
    { name: "Infaq & Keuangan", href: "/infaq" },
    { name: "Galeri & Kontak", href: "/galeri" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav shadow-lg shadow-slate-100/50 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/30 group-hover:scale-105 transition-transform duration-300">
                {/* Crescent Moon and Star SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  <polygon points="12 2 13 5 16 5 14 7 15 10 12 8 9 10 10 7 8 5 11 5 12 2" className="fill-amber-400 stroke-none" />
                </svg>
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {musholaData.name.split(" ")[0]}
                </span>
                <span className="font-semibold text-sm block text-emerald-600 -mt-1">
                  {musholaData.name.split(" ").slice(1).join(" ")}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-semibold transition-colors duration-200 text-sm ${
                      isActive
                        ? "text-emerald-600"
                        : "text-slate-600 hover:text-emerald-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button & Hamburger */}
            <div className="flex items-center space-x-4">
              <Link
                href="/infaq"
                className="hidden lg:flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Heart className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Infaq Online</span>
              </Link>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-slate-100 transition-colors"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-2xl p-6 transition-transform duration-300 ease-out transform md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <span className="font-extrabold text-lg text-slate-900">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-semibold py-3 px-4 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-600 font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <div className="pt-6 border-t border-slate-100">
            <Link
              href="/infaq"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-emerald-600/10 transition-all duration-300"
            >
              <Heart className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Infaq Online</span>
            </Link>
            <Link
              href={`https://wa.me/${musholaData.whatsappNumber}`}
              target="_blank"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl mt-3 transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Hubungi Pengurus</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
