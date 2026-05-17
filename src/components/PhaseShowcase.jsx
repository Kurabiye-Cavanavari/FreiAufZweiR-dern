import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { PHASES } from "../data/route";
import { MapPin } from "lucide-react";

export default function PhaseShowcase() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const phase = PHASES[active];

  return (
    <section id="phases" className="relative py-24 bg-bg-0" data-testid="phase-showcase">
      <div className="max-w-[1500px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="cinema-line w-12" />
            <span className="font-cinzel text-[10px] tracking-[0.45em] text-gold">{t("route_section.eyebrow")}</span>
            <span className="cinema-line w-12" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-ink leading-none">{t("route_section.title")}</h2>
          <p className="mt-3 text-ink-2 max-w-2xl">{t("route_section.subtitle")}</p>
        </div>

        {/* Phase tabs */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="phase-tabs">
          {PHASES.map((p, i) => {
            const isActive = i === active;
            return (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                data-testid={`phase-tab-${p.id}`}
                className={`text-left p-4 border transition-all ${
                  isActive ? "border-gold bg-gold/5" : "border-gold/15 hover:border-gold/40"
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl text-gold leading-none">0{p.id}</span>
                  <div className="font-cinzel text-[10px] tracking-[0.3em] text-ink-2">PHASE</div>
                </div>
                <div className="mt-2 font-bebas tracking-[0.16em] text-[13px] text-ink">
                  {t(`phases.phase${p.id}.title`)}
                </div>
                <div className="mt-1 flex gap-3 text-[11px] text-ink-2">
                  <span>{t(`phases.phase${p.id}.days`)}</span>
                  <span>·</span>
                  <span>{t(`phases.phase${p.id}.km`)}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active phase — creative film-card layout */}
        <div className="mt-14 relative max-w-[1200px] mx-auto" data-testid="phase-active-block">
          {/* Giant watermark number behind */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-12 left-0 right-0 text-center font-display select-none"
            style={{
              fontSize: "clamp(220px, 36vw, 480px)",
              lineHeight: 1,
              color: "transparent",
              WebkitTextStroke: "1px rgba(212,164,55,0.18)",
              opacity: 0.55,
            }}
          >
            0{phase.id}
          </div>

          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            {/* Compact polaroid image, centered, max 540px */}
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex justify-center"
              data-testid="phase-active-image"
            >
              <div className="relative w-full max-w-[560px] group">
                <div className="absolute -inset-1 bg-gradient-to-br from-gold/30 via-transparent to-ember/30 blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
                <div className="relative overflow-hidden border border-gold/30 bg-bg-2">
                  <img src={phase.image} alt={phase.title} className="w-full block transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute top-3 left-3 chip">PHASE 0{phase.id}</div>
                  <div className="absolute bottom-3 right-3 font-bebas tracking-[0.22em] text-[10px] text-ink/85 bg-black/50 px-2.5 py-1 border border-gold/20">
                    {t(`phases.phase${phase.id}.days`)} · {t(`phases.phase${phase.id}.km`)}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              key={`info-${phase.id}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5"
            >
              <div className="font-cinzel text-[10px] tracking-[0.4em] text-gold">CHAPTER 0{phase.id}</div>
              <h3 className="mt-3 font-display text-3xl md:text-5xl text-ink leading-[0.95]">
                {t(`phases.phase${phase.id}.title`)}
              </h3>

              <div className="gold-divider my-6" />

              <div className="font-bebas tracking-[0.25em] text-[11px] text-ink-2 mb-3">CITIES · {phase.cities.length}</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-ink/85">
                {phase.cities.map((c, idx) => (
                  <div key={c} className="flex items-center gap-2 group">
                    <span className="font-display text-gold/70 text-xs w-6 tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                    <MapPin size={11} className="text-ember opacity-60 group-hover:opacity-100" />
                    <span className="group-hover:text-gold transition-colors">{c}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
