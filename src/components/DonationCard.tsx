import Link from "next/link";
import { Heart } from "lucide-react";
import { DonationCampaign } from "@/config/musholaData";

interface DonationCardProps {
  campaign: DonationCampaign;
}

export default function DonationCard({ campaign }: DonationCardProps) {
  const percentage = Math.min(Math.round((campaign.current / campaign.target) * 100), 100);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl hover:shadow-slate-100/80 transition-all duration-300 flex flex-col group h-full">
      {/* Campaign Image */}
      <div className="relative h-56 w-full overflow-hidden shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={campaign.image}
          alt={campaign.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md text-white font-bold text-xs px-3.5 py-1.5 rounded-full border border-emerald-500/20 uppercase tracking-wider">
          {campaign.category}
        </span>
      </div>

      {/* Campaign Body */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-emerald-600 transition-colors line-clamp-1 mb-2">
          {campaign.title}
        </h3>
        <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mb-6">
          {campaign.description}
        </p>

        {/* Progress Bar Info */}
        <div className="mt-auto space-y-3">
          <div className="flex justify-between items-end text-xs font-semibold">
            <span className="text-slate-400">Progres Penggalangan</span>
            <span className="text-emerald-600 text-sm font-extrabold font-mono">
              {percentage}%
            </span>
          </div>

          {/* Progress Line */}
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/20">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Stat Figures */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Terkumpul</span>
              <span className="text-slate-800 font-extrabold text-sm font-mono block">
                {formatRupiah(campaign.current)}
              </span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block font-medium">Target</span>
              <span className="text-slate-800 font-extrabold text-sm font-mono block">
                {formatRupiah(campaign.target)}
              </span>
            </div>
          </div>

          {/* Action trigger */}
          <div className="pt-4">
            <Link
              href="/infaq#pembayaran"
              className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 font-bold py-3 px-4 rounded-xl text-sm transition-all duration-300 transform group-hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
            >
              <Heart className="w-4 h-4 text-emerald-600 group-hover:text-amber-300 fill-transparent group-hover:fill-amber-300 transition-colors" />
              <span>Infaq Sekarang</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
