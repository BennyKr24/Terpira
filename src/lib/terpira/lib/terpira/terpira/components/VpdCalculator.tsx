"use client";

import { useMemo, useState } from "react";

function saturationVaporPressure(temperature: number) {
  // Magnus formula (kPa)
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * temperature) / (b + temperature);
  return 0.61078 * Math.exp(alpha);
}

export function VpdCalculator() {
  const [temperature, setTemperature] = useState(24);
  const [humidity, setHumidity] = useState(55);

  const results = useMemo(() => {
    const t = temperature;
    const rh = Math.min(100, Math.max(0, humidity));

    const svp = saturationVaporPressure(t);
    const avp = (rh / 100) * svp;
    const vpd = svp - avp;

    return {
      svp,
      avp,
      vpd,
      rh,
    };
  }, [temperature, humidity]);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-terpira-border bg-white/70 p-5 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
            Input
          </h2>
          <p className="mt-2 text-sm text-terpira-text/80 dark:text-white/70">
            Enter canopy temperature and relative humidity to calculate VPD.
          </p>

          <div className="mt-4 space-y-4">
            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Temperature (°C)
              <input
                type="number"
                step={0.1}
                value={temperature}
                onChange={(event) => setTemperature(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Relative humidity (%)
              <input
                type="number"
                min={0}
                max={100}
                step={1}
                value={humidity}
                onChange={(event) => setHumidity(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-terpira-border bg-white/70 p-5 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
            Results
          </h2>
          <p className="mt-2 text-sm text-terpira-text/80 dark:text-white/70">
            VPD is calculated from saturation vapor pressure and actual vapor pressure.
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Saturation vapor pressure (SVP)</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.svp.toFixed(2)} kPa
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Actual vapor pressure (AVP)</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.avp.toFixed(2)} kPa
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">VPD</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.vpd.toFixed(2)} kPa
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-terpira-accent/10 p-4 text-sm text-terpira-dark dark:bg-terpira-accent/15 dark:text-white">
            <p className="font-semibold">Note</p>
            <p>
              VPD values between 0.8–1.5 kPa are typically sought for healthy growth. Use this calculator as a quick reference; real-world conditions may
              vary with canopy density and air movement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
