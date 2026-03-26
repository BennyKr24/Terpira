"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { articles } from "@/data/articles";

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/6 px-3 py-2 text-sm font-semibold text-white/90 shadow-sm">
      <div className="text-lg">{value}</div>
      <div className="mt-1 text-xs text-terpira-text/70">{label}</div>
    </div>
  );
}

export function Hero() {
  const floatRef = useRef<SVGSVGElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = floatRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / 40;
    const dy = (e.clientY - cy) / 40;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const benefits = [
    "Praxisnahe Anleitungen",
    "Interaktive Werkzeuge",
    "Kuratierte Forschung",
  ];
  const [bIndex, setBIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setBIndex((i) => (i + 1) % benefits.length), 3200);
    return () => clearInterval(t);
  }, []);

  // VPD mini-demo state and calc (Magnus approximation)
  const [temp, setTemp] = useState(24);
  const [rh, setRh] = useState(55);
  const svp = (T: number) => 0.61094 * Math.exp((17.625 * T) / (243.04 + T));
  const calcVpd = (T: number, RH: number) => {
    const s = svp(T);
    return Math.max(0, s * (1 - RH / 100));
  };

  return (
    <section onMouseMove={onMove} className="site-hero-outer relative mb-12">
      <div className="hero-bg" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <div className="relative z-20 grid grid-cols-12 items-center gap-6">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="hero-title text-white text-4xl md:text-5xl lg:text-6xl leading-tight">Terpira — Wissenschaftliches Cannabiswissen, das wirkt.</h1>

            <div className="mt-4 flex items-baseline gap-4">
              <p className="text-terpira-accent/80 text-lg">{benefits[bIndex]}</p>
              <div className="ml-2 h-2 w-2 rounded-full bg-terpira-accent animate-pulse" aria-hidden />
            </div>

            <p className="mt-6 max-w-3xl text-terpira-text/80 text-lg">Praxis‑ready Guides, interaktive Tools und klare Forschungsergebnisse — sofort anwendbar.</p>

            <div className="mt-8 flex items-center gap-4">
              <Button className="cta-glow relative z-10 overflow-visible" onClick={() => (window.location.href = "/anleitungen")}>Jetzt starten</Button>
              <Link href="/werkzeuge" className="inline-flex items-center rounded-full border border-terpira-border px-4 py-2 text-sm text-white/90">Werkzeuge</Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <StatBadge label="Anleitungen" value={`${articles.length}+`} />
              <StatBadge label="Werkzeuge" value="3" />
              <StatBadge label="Forschung" value=">100 Studien" />
            </div>

            <blockquote className="mt-6 max-w-2xl text-sm italic text-terpira-text/80">„Klar strukturiert, wissenschaftlich fundiert — genau das, was wir in der Praxis brauchen.“ — Praktikerin aus der Branche</blockquote>
          </div>

          <div className="col-span-12 lg:col-span-5 relative">
            <div className="prod-panel ml-auto w-full max-w-md transform-gpu transition-default hover:scale-[1.02]">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">Empfohlenes Werkzeug</h4>
                  <p className="mt-1 text-xs text-terpira-accent/80">VPD‑Planer</p>
                </div>
                <div className="rounded-lg bg-terpira-accent/10 px-3 py-1 text-xs font-semibold text-terpira-dark">Live</div>
              </div>

              <div className="mt-4 grid gap-3">
                <label className="text-xs text-terpira-text/80">Temperatur: <strong className="ml-1">{temp}°C</strong></label>
                <input
                  type="range"
                  min="10"
                  max="35"
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  className="w-full"
                  aria-label="Temperatur"
                />

                <label className="text-xs text-terpira-text/80">Luftfeuchte: <strong className="ml-1">{rh}%</strong></label>
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={rh}
                  onChange={(e) => setRh(Number(e.target.value))}
                  className="w-full"
                  aria-label="Relative Luftfeuchte"
                />

                <div className="flex items-center justify-between text-xs text-terpira-text/80 dark:text-white/70">
                  <span>Geschätztes VPD</span>
                  <strong>{calcVpd(temp, rh).toFixed(2)} kPa</strong>
                </div>

                <div className="mt-2 flex justify-end">
                  <Link href="/werkzeuge/vpd-calculator" className="text-sm text-terpira-accent hover:underline">Zum vollständigen Rechner →</Link>
                </div>
              </div>
            </div>

            <svg ref={floatRef} className="hero-float animated" width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', right: '-40px', top: '40px' }} aria-hidden>
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="#6BCB77" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#0F3D2E" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r="64" fill="url(#g1)" opacity="0.12" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
