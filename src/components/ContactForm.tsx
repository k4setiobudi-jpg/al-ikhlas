"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, MessageSquare, Mail, AlertCircle } from "lucide-react";
import { musholaData } from "@/config/musholaData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setError("Semua kolom formulir harus diisi.");
      return;
    }

    // Honeypot anti-spam check
    if (formData.botcheck) {
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setError(
        "Layanan pengiriman pesan belum dikonfigurasi. Silakan hubungi pengurus via WhatsApp."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: `[Website ${musholaData.name}] ${subject}`,
          from_name: `Website ${musholaData.name}`,
          message,
          botcheck: "",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          botcheck: false,
        });

        // Auto close success notification after 5 seconds
        setTimeout(() => {
          setSuccess(false);
        }, 5000);
      } else {
        setError(
          result.message ||
            "Gagal mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp."
        );
      }
    } catch {
      setError(
        "Terjadi gangguan koneksi saat mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  // WhatsApp link generator with pre-filled text template
  const getWhatsAppLink = () => {
    const text = `Assalamu'alaikum Pengurus ${musholaData.name},\nSaya ingin bertanya mengenai kegiatan/program mushola.\n\nNama: [Tulis nama Anda]\nPertanyaan: [Tulis pertanyaan Anda]`;
    return `https://wa.me/${musholaData.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-100 border border-slate-100 relative overflow-hidden">
      {success && (
        <div className="absolute inset-0 bg-emerald-600/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-6 transition-all duration-300">
          <CheckCircle2 className="w-16 h-16 text-white mb-4 animate-bounce" />
          <h4 className="text-xl font-bold text-white mb-2">Pesan Terkirim!</h4>
          <p className="text-sm text-emerald-100 max-w-sm">
            Jazakumullah khairan. Pesan Anda telah diterima oleh pengurus. Kami akan segera menghubungi Anda kembali.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="mt-6 border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
          >
            Kirim Pesan Lain
          </button>
        </div>
      )}

      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
        <Mail className="w-5 h-5 text-emerald-600" />
        <span>Kirim Pesan Ke Pengurus</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="checkbox"
          name="botcheck"
          checked={formData.botcheck}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, botcheck: e.target.checked }))
          }
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        {error && (
          <div className="flex items-center space-x-2 bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl text-xs font-semibold">
            <AlertCircle className="w-4.5 h-4.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="text-xs font-bold text-slate-500 block mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama Anda"
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-3 px-4 text-sm font-semibold outline-none transition-all"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-xs font-bold text-slate-500 block mb-1.5">
              Alamat Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Masukkan email Anda"
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-3 px-4 text-sm font-semibold outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="text-xs font-bold text-slate-500 block mb-1.5">
            Subjek Pesan
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Topik atau subjek pertanyaan"
            className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-3 px-4 text-sm font-semibold outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="message" className="text-xs font-bold text-slate-500 block mb-1.5">
            Isi Pesan
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            placeholder="Tulis pesan atau pertanyaan Anda di sini..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-3 px-4 text-sm font-semibold outline-none resize-none transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-all duration-300 flex items-center justify-center space-x-2 disabled:bg-emerald-600/60 shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/30"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Kirim Pesan</span>
            </>
          )}
        </button>
      </form>

      {/* WhatsApp CTA alternate */}
      <div className="mt-6 pt-6 border-t border-slate-100 text-center">
        <span className="text-xs font-semibold text-slate-400 block mb-3">
          ATAU HUBUNGI INSTAN VIA WHATSAPP
        </span>
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold py-3 px-6 rounded-xl text-xs border border-emerald-100 transition-colors shadow-sm"
        >
          <MessageSquare className="w-4 h-4 text-emerald-600 fill-transparent" />
          <span>Hubungi via WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
