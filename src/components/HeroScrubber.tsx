"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Heart, MapPin, ArrowDown } from "lucide-react";
import Link from "next/link";
import { musholaData } from "@/config/musholaData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroScrubber() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Setup refs for overlays to animate via GSAP
  const textGroup1Ref = useRef<HTMLDivElement>(null);
  const textGroup2Ref = useRef<HTMLDivElement>(null);
  const textGroup3Ref = useRef<HTMLDivElement>(null);

  const totalFrames = 100;

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const preloadedImages: HTMLImageElement[] = [];

    const getFrameUrl = (idx: number) => {
      return `/image/vid_${String(idx).padStart(3, "0")}.jpg`;
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
        if (loadedCount === totalFrames) {
          imagesRef.current = preloadedImages;
          setImagesLoaded(true);
        }
      };
      preloadedImages[i] = img;
    }
  }, []);

  // Resize canvas handler
  const resizeCanvas = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx || !img) return;

    // Set canvas dimensions based on client bounding rect
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;

    // Cover logic
    const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    const x = (canvasWidth - newWidth) / 2;
    const y = (canvasHeight - newHeight) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, x, y, newWidth, newHeight);
  };

  useGSAP(
    () => {
      if (!imagesLoaded || imagesRef.current.length === 0) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      if (!context) return;

      // Draw first frame initially
      resizeCanvas(canvas, imagesRef.current[0]);

      // Set up responsive resize redraw
      const handleResize = () => {
        if (canvasRef.current && imagesRef.current.length > 0) {
          const currentFrame = Math.round(frameObj.frame);
          resizeCanvas(canvasRef.current, imagesRef.current[currentFrame]);
        }
      };
      window.addEventListener("resize", handleResize);

      const frameObj = { frame: 0 };

      // Main video scrubbing timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // 200% extra viewport height scroll
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Scrub frames (spans the entire timeline duration of 1.0)
      tl.to(
        frameObj,
        {
          frame: totalFrames - 1,
          snap: "frame",
          ease: "none",
          duration: 1.0,
          onUpdate: () => {
            const currentFrame = Math.round(frameObj.frame);
            const img = imagesRef.current[currentFrame];
            if (img && canvasRef.current) {
              resizeCanvas(canvasRef.current, img);
            }
          },
        },
        0
      );

      // Text Overlays Animations
      // Initial state of groups
      gsap.set([textGroup1Ref.current, textGroup2Ref.current, textGroup3Ref.current], {
        opacity: 0,
        y: 50,
        pointerEvents: "none",
      });

      // Group 1: Fades in early and stays visible until fading out to meet Group 2
      tl.to(
        textGroup1Ref.current,
        {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.15,
        },
        0.05
      ).to(
        textGroup1Ref.current,
        {
          opacity: 0,
          y: -40,
          pointerEvents: "none",
          duration: 0.15,
        },
        0.28
      );

      // Group 2: Fades in immediately as Group 1 fades out, stays visible until fading out to meet Group 3
      tl.to(
        textGroup2Ref.current,
        {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.15,
        },
        0.38
      ).to(
        textGroup2Ref.current,
        {
          opacity: 0,
          y: -40,
          pointerEvents: "none",
          duration: 0.15,
        },
        0.60
      );

      // Group 3: Fades in immediately as Group 2 fades out, and remains visible at 100% scroll
      tl.to(
        textGroup3Ref.current,
        {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.15,
        },
        0.70
      ).to(
        textGroup3Ref.current,
        {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.15,
        },
        0.85
      );

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    },
    { scope: containerRef, dependencies: [imagesLoaded] }
  );

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-slate-950">
      {/* Loading Overlay */}
      {!imagesLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 z-50">
          <div className="w-20 h-20 rounded-full border-4 border-emerald-900 border-t-emerald-400 animate-spin mb-4" />
          <h2 className="text-xl font-bold text-white tracking-wide">
            Memuat Halaman...
          </h2>
          <p className="text-sm text-emerald-400 mt-2 font-medium">
            {loadProgress}% selesai
          </p>
        </div>
      )}

      {/* Pinned Screen Viewport */}
      <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
        {/* Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block bg-slate-900 object-cover"
        />

        {/* Overlay Dark Tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-slate-950/60 z-10 pointer-events-none" />

        {/* Story Overlay 1 */}
        <div
          ref={textGroup1Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
        >
          <span className="bg-emerald-500/20 text-emerald-300 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full border border-emerald-500/30 backdrop-blur-sm mb-6">
            Selamat Datang di
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-md">
            {musholaData.name}
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-emerald-100/90 max-w-2xl mt-4 font-medium drop-shadow-sm leading-relaxed">
            {musholaData.tagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <Link href="/infaq" className="btn-accent text-sm sm:text-base flex items-center space-x-2">
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              <span>Infaq Online</span>
            </Link>
            <Link href="/galeri" className="border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Petunjuk Lokasi</span>
            </Link>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-400 text-xs tracking-wider animate-bounce pointer-events-none">
            <span className="mb-2">GULIR KE BAWAH</span>
            <ArrowDown className="w-4 h-4 text-emerald-500" />
          </div>
        </div>

        {/* Story Overlay 2 */}
        <div
          ref={textGroup2Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
        >
          <span className="bg-emerald-500/20 text-emerald-300 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full border border-emerald-500/30 backdrop-blur-sm mb-6">
            Transparansi & Kebersamaan
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
            Satu Hati, Satu Ibadah
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mt-4 font-medium drop-shadow-sm leading-relaxed">
            Mendukung peningkatan prasarana ibadah dan transparansi kas bulanan jamaah secara terbuka.
          </p>
          <div className="flex gap-4 mt-8">
            <Link href="/infaq" className="btn-primary text-sm sm:text-base">
              Lihat Laporan Keuangan
            </Link>
          </div>
        </div>

        {/* Story Overlay 3 */}
        <div
          ref={textGroup3Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
        >
          <span className="bg-emerald-500/20 text-emerald-300 font-bold tracking-widest text-xs uppercase px-4 py-1.5 rounded-full border border-emerald-500/30 backdrop-blur-sm mb-6">
            Kajian & Ibadah
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
            Mari Makmurkan Mushola
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mt-4 font-medium drop-shadow-sm leading-relaxed">
            Ikuti kajian kitab / Al-Qur&apos;an bulanan, TPA anak, dan program sosial kemasyarakatan kami.
          </p>
          <div className="flex gap-4 mt-8">
            <Link href="/profil" className="btn-primary text-sm sm:text-base">
              Profil Lengkap & Kegiatan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
