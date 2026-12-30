"use client";

import React, { useState } from "react";
import { Copy, Check, QrCode, MessageSquare, Download, Search, Filter } from "lucide-react";
import DonationCard from "@/components/DonationCard";
import { musholaData } from "@/config/musholaData";

export default function InfaqPage() {
  const campaigns = musholaData.campaigns;
  const paymentMethods = musholaData.paymentMethods;
  const financialSummary = musholaData.financialSummary;

  // Copying state
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  // QRIS Lightbox state
  const [isQrisOpen, setIsQrisOpen] = useState(false);

  // Cashflow filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"Semua" | "Pemasukan" | "Pengeluaran">("Semua");

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleCopy = (accountNum: string, index: number) => {
    // Strip hyphens for copying if needed, or keep exactly
    navigator.clipboard.writeText(accountNum.replace(/[-]/g, ""));
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  // Filter cashflow
  const filteredCashflow = financialSummary.cashflow.filter((item) => {
    const matchesSearch = item.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.date.includes(searchTerm);
    const matchesCategory = categoryFilter === "Semua" ? true : item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20">
      {/* Page Header */}
      <section className="relative py-16 bg-slate-900 overflow-hidden text-center mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 z-10">
          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm">
            Infaq & Akuntabilitas
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Infaq & Laporan Keuangan
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed font-medium">
            Salurkan amal jariyah Anda untuk syiar dakwah dan ikuti transparansi laporan keuangan kas {musholaData.name}.
          </p>
        </div>
      </section>

      {/* 1. Donation Campaigns Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            Program Donasi
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Peluang Jariyah Aktif
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            Dukung program pembangunan sarana ibadah dan pembinaan santri melalui kampanye donasi berikut.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((camp) => (
            <DonationCard key={camp.id} campaign={camp} />
          ))}
        </div>
      </section>

      {/* 2. Payment Methods Area */}
      <section id="pembayaran" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-24">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-2xl relative overflow-hidden">
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Payment left text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
                Pilihan Rekening
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Metode Pembayaran Transfer & QRIS
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Anda dapat mentransfer langsung ke rekening bank {musholaData.name} atau memindai kode QRIS resmi.
              </p>
              
              <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100/50 space-y-4">
                <span className="text-xs font-bold text-emerald-800 block">
                  PENTING SETELAH TRANSFER
                </span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Harap lakukan konfirmasi transfer kepada Pengurus agar pencatatan infaq Anda dapat dibukukan secara transparan pada laporan kas bulanan.
                </p>
                <a
                  href={`https://wa.me/${musholaData.whatsappNumber}?text=${encodeURIComponent(
                    `Assalamu'alaikum Pengurus ${musholaData.name},\n\nSaya ingin konfirmasi transfer infaq.\nNama: \nNominal: \nCampaign: \n(Harap lampirkan bukti transfer)`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md shadow-emerald-600/10 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Payment right options */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Bank account items */}
                {paymentMethods.map((bank, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md shadow-slate-100/40 relative flex flex-col justify-between h-44 hover:border-emerald-500/20 transition-all"
                  >
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        BANK AKUN
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-800 mt-1">
                        {bank.bankName}
                      </h4>
                      <p className="text-sm font-extrabold font-mono text-emerald-600 tracking-wider mt-3">
                        {bank.accountNumber}
                      </p>
                      <p className="text-[10px] text-slate-500 font-semibold uppercase mt-1">
                        a.n. {bank.accountHolder}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopy(bank.accountNumber, index)}
                      className="mt-auto inline-flex items-center space-x-1.5 self-start bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 font-bold text-xs px-3.5 py-2 rounded-lg border border-slate-200/60 hover:border-emerald-200/50 transition-colors"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin No. Rekening</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}

                {/* QRIS Item */}
                <div className="bg-emerald-900 rounded-2xl p-5 text-white flex flex-col justify-between h-44 hover:bg-emerald-950 transition-colors sm:col-span-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider block">
                        PEMBAYARAN INSTAN
                      </span>
                      <h4 className="text-base font-extrabold mt-1">
                        QRIS Standar Nasional
                      </h4>
                      <p className="text-xs text-emerald-100/70 mt-1 max-w-sm">
                        Mendukung semua aplikasi e-wallet (Gopay, OVO, Dana, LinkAja) dan Mobile Banking.
                      </p>
                    </div>
                    <QrCode className="w-10 h-10 text-emerald-300 shrink-0 hidden sm:block" />
                  </div>
                  <button
                    onClick={() => setIsQrisOpen(true)}
                    className="inline-flex items-center space-x-1.5 self-start bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-sm transition-colors border border-amber-400/20"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Tampilkan Kode QRIS</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Financial Transparency Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-100/50">
          {/* Transparency Headers */}
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-100 mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Akuntabilitas Keuangan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Laporan Kas Keuangan Bulanan
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Laporan arus kas masuk dan keluar secara real-time bulan <span className="font-bold text-slate-800">{financialSummary.month}</span>.
              </p>
            </div>
            
            <a
              href={financialSummary.reportPdfUrl}
              className="inline-flex items-center space-x-2 bg-slate-550 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold px-5 py-3 rounded-xl text-xs transition-colors shadow-sm self-start md:self-auto"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Unduh Laporan PDF ({financialSummary.month})</span>
            </a>
          </div>

          {/* Cashflow summaries cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="p-5 bg-emerald-50/40 border border-emerald-100/50 rounded-2xl">
              <span className="text-xs text-slate-400 font-semibold block">Total Penerimaan</span>
              <span className="text-2xl font-extrabold text-emerald-600 font-mono block mt-1">
                {formatRupiah(financialSummary.income)}
              </span>
            </div>
            <div className="p-5 bg-red-50/40 border border-red-100/50 rounded-2xl">
              <span className="text-xs text-slate-400 font-semibold block">Total Pengeluaran</span>
              <span className="text-2xl font-extrabold text-red-600 font-mono block mt-1">
                -{formatRupiah(financialSummary.expense)}
              </span>
            </div>
            <div className="p-5 bg-amber-50/40 border border-amber-100/50 rounded-2xl">
              <span className="text-xs text-slate-400 font-semibold block">Saldo Bersih ({financialSummary.month})</span>
              <span className="text-2xl font-extrabold text-amber-600 font-mono block mt-1">
                {formatRupiah(financialSummary.balance)}
              </span>
            </div>
          </div>

          {/* Search and Filters panel */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/40">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari deskripsi laporan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-none transition-colors"
              />
            </div>

            {/* Category Filter buttons */}
            <div className="flex items-center space-x-1.5 self-stretch sm:self-auto">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden sm:block" />
              {(["Semua", "Pemasukan", "Pengeluaran"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`flex-1 sm:flex-initial text-center py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    categoryFilter === cat
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/10"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto rounded-2xl border border-slate-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-550 border-b border-slate-100 text-slate-500 text-xs font-bold">
                  <th className="py-4 px-6">Tanggal</th>
                  <th className="py-4 px-6">Keterangan Arus Kas</th>
                  <th className="py-4 px-6 text-center">Tipe</th>
                  <th className="py-4 px-6 text-right">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                {filteredCashflow.length > 0 ? (
                  filteredCashflow.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4.5 px-6 font-mono text-xs whitespace-nowrap">
                        {new Date(row.date).toLocaleDateString("id-ID", {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        })}
                      </td>
                      <td className="py-4.5 px-6 font-semibold text-slate-800">
                        {row.description}
                      </td>
                      <td className="py-4.5 px-6 text-center">
                        <span
                          className={`inline-block font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                            row.category === "Pemasukan"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : "bg-red-50 text-red-700 border border-red-100"
                          }`}
                        >
                          {row.category}
                        </span>
                      </td>
                      <td
                        className={`py-4.5 px-6 text-right font-mono font-bold whitespace-nowrap ${
                          row.category === "Pemasukan" ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {row.category === "Pemasukan" ? "+" : "-"}
                        {formatRupiah(row.amount)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-xs font-semibold text-slate-400">
                      Tidak ada laporan arus kas yang cocok dengan pencarian Anda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* QRIS SVG Interactive Modal */}
      {isQrisOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 transition-all duration-300">
          <div className="absolute inset-0 cursor-default" onClick={() => setIsQrisOpen(false)} />

          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full z-10 border border-slate-100 shadow-2xl relative flex flex-col items-center">
            {/* Modal close */}
            <button
              onClick={() => setIsQrisOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* QRIS Header */}
            <div className="w-full border-b border-slate-100 pb-4 mb-6 text-center">
              <span className="font-extrabold text-lg text-emerald-900">QRIS MUSHOLA AL-IKHLAS</span>
              <p className="text-xs text-slate-400 mt-1">Dukung sarana & operasional mushola</p>
            </div>

            {/* QRIS Code Image */}
            <div className="w-64 h-64 border-2 border-slate-100 p-2 rounded-2xl bg-white flex items-center justify-center shadow-inner mb-6 relative overflow-hidden">
              <img
                src="/image/QRIS_MUSHOLA.jpg"
                alt="QRIS Mushola Al-Ikhlas"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            {/* Merchant info */}
            <span className="text-sm font-bold text-slate-800">{musholaData.name}</span>
            <span className="text-xs text-slate-400 font-semibold mt-0.5">NMID: ID1020304050607</span>

            <div className="w-full mt-6 space-y-3">
              <a
                href={`https://wa.me/${musholaData.whatsappNumber}?text=${encodeURIComponent(
                  `Assalamu'alaikum Pengurus ${musholaData.name},\n\nSaya ingin konfirmasi transfer infaq via QRIS.\nNama: \nNominal: \n(Harap lampirkan screenshot bukti bayar QRIS)`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konfirmasi via WhatsApp</span>
              </a>
              <button
                onClick={() => setIsQrisOpen(false)}
                className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl text-xs transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
