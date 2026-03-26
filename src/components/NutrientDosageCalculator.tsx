"use client";

import { useMemo, useState } from "react";

export function NutrientDosageCalculator() {
  const [volume, setVolume] = useState(100);
  const [targetPpm, setTargetPpm] = useState(1000);
  const [currentPpm, setCurrentPpm] = useState(150);

  const results = useMemo(() => {
    const normalizedVolume = Math.max(0, volume);
    const normalizedTarget = Math.max(0, targetPpm);
    const normalizedCurrent = Math.max(0, currentPpm);

    const deltaPpm = Math.max(0, normalizedTarget - normalizedCurrent);
    const gramsNeeded = (deltaPpm * normalizedVolume) / 1000;

    return { deltaPpm, gramsNeeded };
  }, [volume, targetPpm, currentPpm]);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-terpira-border bg-white/70 p-5 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
            Inputs
          </h2>
          <p className="mt-2 text-sm text-terpira-text/80 dark:text-white/70">
            Enter your reservoir volume and current/target EC (approximate ppm) to estimate how much nutrient to add.
          </p>

          <div className="mt-4 space-y-4">
            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Reservoir volume (L)
              <input
                type="number"
                min={0}
                step={1}
                value={volume}
                onChange={(event) => setVolume(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Current PPM (approx.)
              <input
                type="number"
                min={0}
                step={10}
                value={currentPpm}
                onChange={(event) => setCurrentPpm(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Target PPM (approx.)
              <input
                type="number"
                min={0}
                step={10}
                value={targetPpm}
                onChange={(event) => setTargetPpm(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-terpira-border bg-white/70 p-5 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
            Estimated dosage
          </h2>
          <p className="mt-2 text-sm text-terpira-text/80 dark:text-white/70">
            Calculated amount of nutrient concentrate to add to reach the target PPM.
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">PPM increase needed</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.deltaPpm.toFixed(0)} ppm
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Approximate nutrient addition</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.gramsNeeded.toFixed(1)} g
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-terpira-accent/10 p-4 text-sm text-terpira-dark dark:bg-terpira-accent/15 dark:text-white">
            <p className="font-semibold">Note</p>
            <p>
              This is a simplified estimate (1 ppm ≈ 1 mg/L). Actual dosing depends on
              your nutrient formulation and solution conductivity calibration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
