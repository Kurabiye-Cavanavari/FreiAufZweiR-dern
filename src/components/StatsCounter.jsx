import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FACTS } from "../config";

function useCounter(target, inView, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setVal(Math.floor(target * (0.5 - Math.cos(Math.PI * p) / 2)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return val;
}

const Tile = ({ end, suffix = "", label, decimals = 0, inView, prefix = "" }) => {
  const v = useCounter(end, inView);
  const formatted = decimals
    ? (v / Math.pow(10, decimals)).toFixed(decimals)
    : v.toLocaleString("en");
  return (
    <div className="relative p-6 md:p-8 glass lift" data-testid={`stat-${label.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="font-display text-5xl md:text-6xl text-gold glow-gold tabular-nums">
        {prefix}{formatted}{suffix}
      </div>
      <div className="font-bebas tracking-[0.25em] text-[12px] text-ink/70 mt-2">{label}</div>
    </div>
  );
};

export default function StatsCounter({ riders = 0 }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="relative py-24 bg-bg-1" data-testid="stats-section">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
        <div className="flex items-center gap-3 mb-8">
          <span className="cinema-line w-12" />
          <span className="font-cinzel text-[10px] tracking-[0.45em] text-gold">{t("numbers.eyebrow")}</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Tile end={FACTS.days} label={t("numbers.days_label")} inView={inView} />
          <Tile end={25000} suffix="+" label={t("numbers.km_label")} inView={inView} />
          <Tile end={FACTS.citiesMajor} label={t("numbers.cities_label")} inView={inView} />
          <Tile end={FACTS.countries} label={t("numbers.countries_label")} inView={inView} />
          <Tile end={6000} suffix="+" label={t("numbers.villages_label")} inView={inView} />
          <Tile end={riders} label={t("numbers.riders_label")} inView={inView} />
        </div>
      </div>
    </section>
  );
}
