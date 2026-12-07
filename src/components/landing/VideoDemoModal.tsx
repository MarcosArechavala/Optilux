"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, PlayCircle, ExternalLink, CheckCircle2, ArrowRight } from "lucide-react";

export interface VideoModalData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  youtubeId: string;
  highlights: string[];
}

interface VideoDemoModalProps {
  video: VideoModalData | null;
  onClose: () => void;
  onRequestDemo: () => void;
}

export function VideoDemoModal({
  video,
  onClose,
  onRequestDemo,
}: VideoDemoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-100">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-full">
              <PlayCircle className="w-3.5 h-3.5" />
              {video.badge}
            </span>
            <h3
              id="video-modal-title"
              className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
            >
              {video.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">{video.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Container 16:9 */}
        <div className="bg-slate-950 relative w-full aspect-video shrink-0">
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>

        {/* Highlights & Actions */}
        <div className="p-5 sm:px-6 bg-slate-50/80 border-t border-slate-100 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {video.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-xs text-slate-700 bg-white border border-slate-200/80 rounded-xl p-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-200/60 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Abrir en YouTube
            </a>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link
                href="/login"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 text-sm font-semibold transition"
              >
                Probar ERP en vivo
              </Link>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo();
                }}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition"
              >
                Solicitar Demo Guiada
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
