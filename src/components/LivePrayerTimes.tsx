"use client";

import { useEffect, useState } from "react";
import { Clock, Volume2 } from "lucide-react";
import { musholaData } from "@/config/musholaData";

export default function LivePrayerTimes() {
  const [time, setTime] = useState<Date | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string; countdown: string } | null>(null);
  const [activePrayer, setActivePrayer] = useState<string>("");

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!time) return;

    const parsePrayerTime = (prayerName: string, timeStr: string) => {
      const [hours, minutes] = timeStr.split(":").map(Number);
      const prayerDate = new Date(time);
      prayerDate.setHours(hours, minutes, 0, 0);
      return prayerDate;
    };

    const prayers = Object.entries(musholaData.prayerTimes).map(([name, timeStr]) => {
      let targetDate = parsePrayerTime(name, timeStr);
      // If the target time has passed for today, set it to tomorrow
      if (targetDate.getTime() <= time.getTime()) {
        targetDate = new Date(targetDate.getTime() + 24 * 60 * 60 * 1000);
      }
      return { name, targetDate, originalTime: timeStr };
    });

    // Find the next upcoming prayer (smallest difference)
    prayers.sort((a, b) => a.targetDate.getTime() - b.targetDate.getTime());
    const upcoming = prayers[0];

    // Determine the current active prayer phase
    // Active prayer is the one that has occurred but the next one hasn't yet.
    // To find it, find which prayer has the largest date that is <= current time today.
    const todayPrayers = Object.entries(musholaData.prayerTimes).map(([name, timeStr]) => {
      const targetDate = parsePrayerTime(name, timeStr);
      return { name, targetDate };
    });
    
    // Sort descending
    todayPrayers.sort((a, b) => b.targetDate.getTime() - a.targetDate.getTime());
    
    // Find first one that has already started today
    let currentActive = todayPrayers.find((p) => p.targetDate.getTime() <= time.getTime());
    if (!currentActive) {
      // If none has started today, then Isya yesterday is active
      currentActive = todayPrayers.find((p) => p.name === "Isya") || todayPrayers[0];
    }
    
    setActivePrayer(upcoming.name); // We will highlight the next upcoming prayer as requested ("auto-highlighting for the next upcoming prayer")

    // Calculate countdown string
    const diff = upcoming.targetDate.getTime() - time.getTime();
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const countdownStr = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    setNextPrayer({
      name: upcoming.name,
      countdown: countdownStr,
    });
  }, [time]);

  // Formatted date
  const getFormattedDate = () => {
    if (!time) return "...";
    return time.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getFormattedTime = () => {
    if (!time) return "00:00:00";
    return time.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };


  
  // Hardcoded or simple dynamic Hijri representation for authenticity
  const getHijriDate = () => {
    return "13 Rabi'ul Awwal 1448 H";
  };

  return (
    <div className="w-full max-w-5xl mx-auto -mt-24 relative z-30 px-4">
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-emerald-500/20">
        {/* Glow Accent */}
        <div className="absolute -right-24 -top-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Clock Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pb-6 border-b border-slate-200/60 mb-6 gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-sm font-semibold text-emerald-600 tracking-wider uppercase mb-1">
              Waktu Sholat Hari Ini
            </h3>
            <p className="text-lg font-bold text-slate-800">{getFormattedDate()}</p>
            <p className="text-xs text-slate-500 font-semibold">{getHijriDate()}</p>
          </div>

          <div className="flex items-center space-x-4 bg-emerald-50 border border-emerald-100 rounded-2xl px-5 py-3 shadow-sm">
            <Clock className="w-5 h-5 text-emerald-600 animate-pulse" />
            <div className="text-right">
              <span className="font-extrabold text-2xl text-slate-800 font-mono tracking-wider">
                {getFormattedTime()}
              </span>
              <span className="text-[10px] block text-emerald-600 font-bold uppercase tracking-wider">
                WIB (Semarang)
              </span>
            </div>
          </div>

          {/* Countdown widget */}
          {nextPrayer && (
            <div className="bg-amber-50 border border-amber-200/60 rounded-2xl px-5 py-3 text-center md:text-left min-w-[200px]">
              <span className="text-[11px] block text-amber-700 font-bold uppercase tracking-wider">
                Menuju {nextPrayer.name}
              </span>
              <span className="text-2xl font-extrabold text-amber-600 font-mono tracking-widest block">
                -{nextPrayer.countdown}
              </span>
            </div>
          )}
        </div>

        {/* Prayer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(musholaData.prayerTimes).map(([name, timeStr]) => {
            const isUpcoming = activePrayer === name;
            return (
              <div
                key={name}
                className={`relative flex flex-col items-center justify-center p-5 rounded-2xl transition-all duration-300 border ${
                  isUpcoming
                    ? "active-prayer-card scale-105 border-amber-500 bg-amber-50/40"
                    : "bg-white/50 border-slate-100 hover:border-emerald-500/30 hover:bg-emerald-50/10"
                }`}
              >
                {isUpcoming && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm flex items-center space-x-1">
                    <Volume2 className="w-2.5 h-2.5" />
                    <span>Berikutnya</span>
                  </span>
                )}
                <span className={`text-sm font-semibold tracking-wide ${isUpcoming ? "text-amber-800" : "text-slate-500"}`}>
                  {name}
                </span>
                <span className={`text-2xl font-extrabold mt-2 font-mono tracking-tight ${isUpcoming ? "text-amber-600" : "text-slate-800"}`}>
                  {timeStr}
                </span>
                <span className={`text-[10px] mt-1 font-medium ${isUpcoming ? "text-amber-700" : "text-slate-400"}`}>
                  WIB
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
