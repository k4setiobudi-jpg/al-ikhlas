"use client";

import { useEffect, useState } from "react";
import { Clock, Volume2 } from "lucide-react";
import { musholaData, type PrayerTimes } from "@/config/musholaData";

const SEMARANG_CITY_ID_V3 = "74db120f0a8e5646ef5a30154e9f6deb";
const SEMARANG_CITY_ID_V2 = "1433";
const CACHE_KEY = "mushola_prayer_times_semarang";
const TIME_PATTERN = /^\d{2}:\d{2}$/;

const HIJRI_MONTHS = [
  "Muharam",
  "Safar",
  "Rabiulawal",
  "Rabiulakhir",
  "Jumadilawal",
  "Jumadilakhir",
  "Rajab",
  "Syakban",
  "Ramadan",
  "Syawal",
  "Zulkaidah",
  "Zulhijah",
] as const;

const gregorianToHijriFallback = (gYear: number, gMonth: number, gDay: number) => {
  const a = Math.floor((14 - gMonth) / 12);
  const y = gYear + 4800 - a;
  const m = gMonth + 12 * a - 3;
  const jd =
    gDay +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;
  const l = jd - 1948439 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { day, month, year };
};

const formatHijriDate = (date: Date): string => {
  // Extract only numeric day/month/year so we never rely on mobile ICU/CLDR
  // localized month names or era labels (which can misrender Rajab/H as Juli/SM).
  for (const locale of ["en-u-ca-islamic-umalqura", "en-u-ca-islamic"]) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "numeric",
        year: "numeric",
        numberingSystem: "latn",
        timeZone: "Asia/Jakarta",
      });
      if (!formatter.resolvedOptions().calendar.startsWith("islamic")) continue;

      const parts = formatter.formatToParts(date);
      const day = parseInt(parts.find((p) => p.type === "day")?.value ?? "", 10);
      const month = parseInt(parts.find((p) => p.type === "month")?.value ?? "", 10);
      const year = parseInt(parts.find((p) => p.type === "year")?.value ?? "", 10);

      if (day >= 1 && day <= 30 && month >= 1 && month <= 12 && year > 0 && year < 1900) {
        return `${day} ${HIJRI_MONTHS[month - 1]} ${year} H`;
      }
    } catch {
      // Try next calendar locale or fall back to manual calculation
    }
  }

  const [gYear, gMonth, gDay] = getJakartaDateKey(date).split("-").map(Number);
  const { day, month, year } = gregorianToHijriFallback(gYear, gMonth, gDay);
  return `${day} ${HIJRI_MONTHS[month - 1]} ${year} H`;
};

interface MyQuranJadwal {
  subuh?: string;
  terbit?: string;
  dzuhur?: string;
  ashar?: string;
  maghrib?: string;
  isya?: string;
}

const getJakartaDateKey = (date: Date): string => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return `${year}-${month}-${day}`;
};

const isValidPrayerTimes = (times: unknown): times is PrayerTimes => {
  if (!times || typeof times !== "object") return false;
  const candidate = times as Record<string, unknown>;
  const keys: (keyof PrayerTimes)[] = ["Subuh", "Syuruq", "Dzuhur", "Ashar", "Maghrib", "Isya"];
  return keys.every((key) => typeof candidate[key] === "string" && TIME_PATTERN.test(candidate[key]));
};

const mapJadwalToPrayerTimes = (jadwal?: MyQuranJadwal): PrayerTimes | null => {
  if (!jadwal) return null;
  const candidate: PrayerTimes = {
    Subuh: jadwal.subuh ?? "",
    Syuruq: jadwal.terbit ?? "",
    Dzuhur: jadwal.dzuhur ?? "",
    Ashar: jadwal.ashar ?? "",
    Maghrib: jadwal.maghrib ?? "",
    Isya: jadwal.isya ?? "",
  };
  return isValidPrayerTimes(candidate) ? candidate : null;
};

export default function LivePrayerTimes() {
  const [time, setTime] = useState<Date | null>(null);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes>(musholaData.prayerTimes);
  const [dataSource, setDataSource] = useState<"live" | "fallback">("fallback");
  const [nextPrayer, setNextPrayer] = useState<{ name: string; countdown: string } | null>(null);
  const [activePrayer, setActivePrayer] = useState<string>("");

  const dateKey = time ? getJakartaDateKey(time) : null;

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!dateKey) return;

    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as { date?: string; times?: unknown };
        if (cached.date === dateKey && isValidPrayerTimes(cached.times)) {
          setPrayerTimes(cached.times);
          setDataSource("live");
          return;
        }
      }
    } catch {
      // Ignore storage errors (e.g., private browsing)
    }

    const controller = new AbortController();

    const saveAndApply = (parsed: PrayerTimes) => {
      if (controller.signal.aborted) return;
      setPrayerTimes(parsed);
      setDataSource("live");
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ date: dateKey, times: parsed }));
      } catch {
        // Ignore storage errors
      }
    };

    const fetchFromV3 = async (): Promise<PrayerTimes | null> => {
      const res = await fetch(
        `https://api.myquran.com/v3/sholat/jadwal/${SEMARANG_CITY_ID_V3}/${dateKey}`,
        { signal: controller.signal }
      );
      if (!res.ok) return null;
      const json = (await res.json()) as {
        status?: boolean;
        data?: { jadwal?: Record<string, MyQuranJadwal> };
      };
      return json.status ? mapJadwalToPrayerTimes(json.data?.jadwal?.[dateKey]) : null;
    };

    const fetchFromV2 = async (): Promise<PrayerTimes | null> => {
      const res = await fetch(
        `https://api.myquran.com/v2/sholat/jadwal/${SEMARANG_CITY_ID_V2}/${dateKey}`,
        { signal: controller.signal }
      );
      if (!res.ok) return null;
      const json = (await res.json()) as {
        status?: boolean;
        data?: { jadwal?: MyQuranJadwal };
      };
      return json.status ? mapJadwalToPrayerTimes(json.data?.jadwal) : null;
    };

    const fetchPrayerTimes = async () => {
      for (const fetcher of [fetchFromV3, fetchFromV2]) {
        try {
          const parsed = await fetcher();
          if (parsed) {
            saveAndApply(parsed);
            return;
          }
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") return;
        }
      }
    };

    fetchPrayerTimes();

    return () => controller.abort();
  }, [dateKey]);

  useEffect(() => {
    if (!time || !dateKey) return;

    const parsePrayerTime = (timeStr: string) => new Date(`${dateKey}T${timeStr}:00+07:00`);

    const prayers = Object.entries(prayerTimes).map(([name, timeStr]) => {
      let targetDate = parsePrayerTime(timeStr);
      // If the target time has passed for today, set it to tomorrow
      if (targetDate.getTime() <= time.getTime()) {
        targetDate = new Date(targetDate.getTime() + 24 * 60 * 60 * 1000);
      }
      return { name, targetDate };
    });

    // Find the next upcoming prayer (smallest difference)
    prayers.sort((a, b) => a.targetDate.getTime() - b.targetDate.getTime());
    const upcoming = prayers[0];

    setActivePrayer(upcoming.name); // Highlight the next upcoming prayer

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
  }, [time, dateKey, prayerTimes]);

  // Formatted date in WIB (Asia/Jakarta)
  const getFormattedDate = () => {
    if (!time) return "...";
    return time.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Jakarta",
    });
  };

  const getFormattedTime = () => {
    if (!time) return "00:00:00";
    return time.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    });
  };

  const getHijriDate = () => {
    if (!time) return "...";
    return formatHijriDate(time);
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
          {Object.entries(prayerTimes).map(([name, timeStr]) => {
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

        {/* Source attribution */}
        <div className="mt-5 flex items-center justify-center md:justify-end gap-1.5 text-[11px] text-slate-400 font-medium">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              dataSource === "live" ? "bg-emerald-500" : "bg-amber-400"
            }`}
          />
          <span>
            {dataSource === "live"
              ? "Tersinkronisasi otomatis — Bimas Islam Kemenag RI (via MyQuran API)"
              : "Menampilkan jadwal cadangan — Bimas Islam Kemenag RI"}
          </span>
        </div>
      </div>
    </div>
  );
}
