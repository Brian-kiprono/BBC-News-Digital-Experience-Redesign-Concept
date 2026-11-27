import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  HelpCircle,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { VERIFY_CASES } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { VerifyCase } from '../types/news';
import { EditorialMedia } from './BrandMark';

export const VerifyView: React.FC<{ caseId?: string }> = ({ caseId }) => {
  const { navigate, navigateToArticle } = useNews();
  const activeCase = VERIFY_CASES.find((c) => c.id === caseId) || VERIFY_CASES[0];
  const [sliderPos, setSliderPos] = useState(52);

  const renderVerdictBadge = (verdict: VerifyCase['verdict']) => {
    switch (verdict) {
      case 'Verified':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Verified
          </span>
        );
      case 'Needs Context':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Needs Context
          </span>
        );
      case 'Unverified':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#FF6B6B]">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            Unverified / Disputed
          </span>
        );
    }
  };

  return (
    <div className="pb-20">
      {/* Masthead */}
      <section className="bg-neutral-950 text-white border-b border-neutral-800">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-[#BB1919] text-white px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              BBC Verify · Concept Lab
            </span>
            <span className="text-xs text-neutral-400">
              Educational Verification Methodology Demonstration
            </span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-[1.12]">
            Evidence-based journalism, geolocation & visual forensics
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-neutral-300 leading-relaxed">
            Explore how open-source investigators verify viral imagery, inspect sun shadows, and cross-check public telemetry. All case studies below are clearly labeled educational demonstrations.
          </p>
        </div>
      </section>

      {/* Case Switcher Tabs */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mr-2">
            Case Files:
          </span>
          {VERIFY_CASES.map((c, idx) => {
            const active = c.id === activeCase.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate({ type: 'verify', caseId: c.id })}
                className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                    : 'bg-white dark:bg-[#1C1C21] text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700'
                }`}
              >
                Case 0{idx + 1}: {c.method}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Case Investigation */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Interactive Comparison Slider & Visual Evidence */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              {renderVerdictBadge(activeCase.verdict)}
              <span className="font-mono-tabular text-xs text-neutral-500 dark:text-neutral-400">
                {activeCase.publishedLabel}
              </span>
            </div>

            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white leading-snug">
              {activeCase.title}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              {activeCase.summary}
            </p>

            {/* Interactive Before / After Geolocation Comparison Viewer */}
            <div className="mt-7 border border-neutral-300 dark:border-neutral-700 bg-neutral-950">
              <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs text-neutral-300">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF6B6B]" aria-hidden="true" />
                  Interactive Evidence Comparison
                </span>
                <span className="font-mono-tabular text-[11px] text-neutral-400">
                  Split: {sliderPos}%
                </span>
              </div>

              <div className="relative overflow-hidden select-none">
                {/* Base Layer: Verified Telemetry Overlay */}
                <div className="relative">
                  <EditorialMedia
                    visualPlate={activeCase.visualPlate}
                    imageUrl={
                      activeCase.visualPlate === 'photo-north-sea'
                        ? '/src/assets/images/lead_north_sea_energy_1795795981208.jpg'
                        : activeCase.visualPlate === 'photo-nairobi'
                        ? '/src/assets/images/africa_nairobi_innovation_1795795983372.jpg'
                        : undefined
                    }
                    alt={activeCase.afterLabel}
                    aspectClass="aspect-[16/9]"
                  />
                  {/* Verification Grid Overlay */}
                  <div className="absolute inset-0 pointer-events-none border-2 border-[#E52D2D]/40">
                    <div className="absolute top-3 right-3 bg-neutral-950/90 text-white px-2.5 py-1 text-[11px] font-mono-tabular">
                      {activeCase.afterLabel}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-neutral-950/90 text-emerald-400 px-2.5 py-1 text-[11px] font-mono-tabular">
                      {activeCase.sunAzimuth}
                    </div>
                  </div>
                </div>

                {/* Clipped Left Layer: Claimed / Baseline Layer */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <div className="h-full w-full grayscale contrast-125 brightness-90">
                    <EditorialMedia
                      visualPlate={activeCase.visualPlate}
                      imageUrl={
                        activeCase.visualPlate === 'photo-north-sea'
                          ? '/src/assets/images/lead_north_sea_energy_1795795981208.jpg'
                          : activeCase.visualPlate === 'photo-nairobi'
                          ? '/src/assets/images/africa_nairobi_innovation_1795795983372.jpg'
                          : undefined
                      }
                      alt={activeCase.beforeLabel}
                      aspectClass="aspect-[16/9]"
                    />
                  </div>
                  <div className="absolute top-3 left-3 bg-black/85 text-amber-300 px-2.5 py-1 text-[11px] font-mono-tabular">
                    {activeCase.beforeLabel}
                  </div>
                </div>

                {/* Vertical Divider Handle */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                />
              </div>

              {/* Accessible Range Slider */}
              <div className="px-4 py-3 bg-neutral-900 border-t border-neutral-800 flex items-center gap-4">
                <span className="text-[11px] text-neutral-400 whitespace-nowrap">Claim View</span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Compare claimed footage and verified telemetry overlay"
                  className="w-full accent-[#E52D2D] cursor-pointer"
                />
                <span className="text-[11px] text-emerald-400 whitespace-nowrap">Verified Overlay</span>
              </div>
            </div>
          </div>

          {/* Right: Coordinates, Step-by-Step Forensic Trail */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-5 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-3">
                Forensic Telemetry Summary
              </h3>
              <dl className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <dt className="text-neutral-500 inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Coordinates
                  </dt>
                  <dd className="font-mono-tabular font-semibold text-neutral-900 dark:text-white">
                    {activeCase.coordinates}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <dt className="text-neutral-500 inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Calibration
                  </dt>
                  <dd className="font-mono-tabular font-semibold text-neutral-900 dark:text-white">
                    {activeCase.sunAzimuth}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-neutral-500">Verification Method</dt>
                  <dd className="font-semibold text-neutral-900 dark:text-white">
                    {activeCase.method}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                Verification Steps & Sources
              </h3>
              {activeCase.evidenceSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121215]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono-tabular text-xs font-bold text-[#BB1919] dark:text-[#E52D2D]">
                      {st.step}
                    </span>
                    <span className="text-[11px] font-medium text-neutral-500">
                      {st.sourceType}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {st.finding}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateToArticle('maritime-channel-verify')}
              className="w-full py-3 px-4 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Read Full Verification Explainer Article →
            </button>
          </aside>
        </div>

        {/* All Cases Matrix */}
        <div className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white mb-6">
            Fact-Check & Verification Archive (Demonstration)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFY_CASES.map((vc) => (
              <article
                key={vc.id}
                onClick={() => navigate({ type: 'verify', caseId: vc.id })}
                className="p-5 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-neutral-400 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    {renderVerdictBadge(vc.verdict)}
                    <span className="text-[11px] text-neutral-500">{vc.method}</span>
                  </div>
                  <h3 className="font-serif-editorial text-lg font-bold text-neutral-950 dark:text-white leading-snug">
                    {vc.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {vc.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 text-xs font-bold text-[#BB1919] dark:text-[#E52D2D]">
                  Inspect Case File →
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
