"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title?: string;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function Lightbox({
  isOpen,
  onClose,
  imageUrl,
  title,
  onPrev,
  onNext,
}: LightboxProps) {
  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4 transition-all duration-300">
      {/* Close Area */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Top Banner Actions */}
      <div className="absolute top-4 left-0 right-0 px-6 flex justify-between items-center z-10 pointer-events-none">
        <h4 className="text-white text-sm sm:text-base font-semibold drop-shadow-md truncate max-w-[70%]">
          {title}
        </h4>
        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-slate-900/60 hover:bg-emerald-600/80 text-white transition-all cursor-pointer pointer-events-auto shadow-md border border-white/10"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div className="relative max-w-5xl max-h-[80vh] w-full h-full flex items-center justify-center z-10 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title || "Lightbox Image"}
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl pointer-events-auto select-none transition-transform duration-300"
        />
      </div>

      {/* Navigation Arrows */}
      {onPrev && (
        <button
          onClick={onPrev}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/60 hover:bg-emerald-600/80 text-white transition-all z-25 cursor-pointer shadow-md border border-white/10"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {onNext && (
        <button
          onClick={onNext}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/60 hover:bg-emerald-600/80 text-white transition-all z-25 cursor-pointer shadow-md border border-white/10"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Footer Indicators */}
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
          Gunakan tombol Panah ◄ / ► atau ESC
        </span>
      </div>
    </div>
  );
}
