"use client";

import { useMemo, useState } from "react";

export function GrowLightCalculator() {
  const [area, setArea] = useState(1);
  const [targetPpfd, setTargetPpfd] = useState(750);
  const [efficacy, setEfficacy] = useState(2.5);
  const [fixtureWattage, setFixtureWattage] = useState(600);

  const results = useMemo(() => {
    const normalizedArea = Math.max(0, area);
    const normalizedPpfd = Math.max(0, targetPpfd);
    const normalizedEfficacy = Math.max(0.1, efficacy);
    const normalizedWattage = Math.max(1, fixtureWattage);

    const requiredPpf = normalizedArea * normalizedPpfd; // µmol/s
    const requiredWatts = requiredPpf / normalizedEfficacy;
    const fixtures = requiredWatts / normalizedWattage;

    return {
      requiredPpf,
      requiredWatts,
      fixtures,
      fixturesRounded: Math.ceil(fixtures),
    };
  }, [area, targetPpfd, efficacy, fixtureWattage]);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-terpira-border bg-white/70 p-5 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
            Input parameters
          </h2>
          <p className="mt-2 text-sm text-terpira-text/80 dark:text-white/70">
            Adjust the values below to estimate the number of fixtures and overall power required for your canopy.
          </p>

          <div className="mt-4 space-y-4">
            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Canopy area (m²)
              <input
                type="number"
                min={0}
                step={0.1}
                value={area}
                onChange={(event) => setArea(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Target PPFD (µmol/m²/s)
              <input
                type="number"
                min={0}
                step={10}
                value={targetPpfd}
                onChange={(event) => setTargetPpfd(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Fixture efficacy (µmol/J)
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={efficacy}
                onChange={(event) => setEfficacy(parseFloat(event.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-terpira-border bg-white/80 px-3 py-2 text-sm text-terpira-dark shadow-sm outline-none transition focus:border-terpira-accent focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/70 dark:text-white"
              />
            </label>

            <label className="block text-sm font-medium text-terpira-dark dark:text-white">
              Fixture wattage (W)
              <input
                type="number"
                min={1}
                step={10}
                value={fixtureWattage}
                onChange={(event) => setFixtureWattage(parseFloat(event.target.value) || 0)}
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
            Instant feedback based on your inputs. For best results, verify your canopy measurements and use manufacturer datasheets for fixture specifications.
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Required total PPF</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.requiredPpf.toFixed(0)} µmol/s
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Estimated power draw</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.requiredWatts.toFixed(0)} W
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-terpira-surface/80 px-4 py-3 text-sm dark:bg-slate-800/40">
              <span className="text-terpira-dark dark:text-white">Fixtures required</span>
              <span className="font-semibold text-terpira-dark dark:text-white">
                {results.fixturesRounded} (≈{results.fixtures.toFixed(1)})
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-terpira-accent/10 p-4 text-sm text-terpira-dark dark:bg-terpira-accent/15 dark:text-white">
            <p className="font-semibold">Note</p>
            <p>
              This calculator provides a theoretical starting point. Actual
              layout, reflectivity, and fixture placement will influence
              delivered PPFD.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
