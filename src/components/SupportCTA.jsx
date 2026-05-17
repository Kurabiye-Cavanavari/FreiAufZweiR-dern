import React from "react";
import { useTranslation } from "react-i18next";
import { Heart, Share2, Fuel, Wrench, Camera, Home } from "lucide-react";
import { KOFI } from "../config";

const icons = [Fuel, Wrench, Camera, Home];

export default function SupportCTA({ compact = false }) {
  const { t } = useTranslation();

  const share = async () => {
    const url = window.location.origin;
    const text = `${t("hero.title")} — ${t("support.title")}`;
    if (navigator.share) {
      try { await navigator.share({ title: "Asphalt Odyssey", text, url }); } catch (e) { /* canceled */ }
    } else {
      try { await navigator.clipboard.writeText(url); alert("Link copied"); } catch (e) {}
    }
  };

  return (
    <section className="relative py-24 bg-bg-2 overflow-hidden" data-testid="support-cta">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(1000px 500px at 80% 30%, rgba(255,122,24,0.10), transparent 60%), radial-gradient(800px 400px at 10% 90%, rgba(212,164,55,0.08), transparent 60%)"
      }} />
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10 relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="cinema-line w-12" />
          <span className="font-cinzel text-[10px] tracking-[0.45em] text-ember">{t("support.badge")}</span>
        </div>
        <h2 className="font-display text-5xl md:text-7xl text-ink leading-none max-w-3xl">{t("support.title")}</h2>
        <p className="mt-5 font-serif-x italic text-2xl text-gold max-w-2xl">{t("support.kicker")}</p>

        <div className="mt-8 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-5">
            <p className="text-ink/90 text-lg leading-relaxed">{t("support.lead")}</p>
            <p className="text-ink-2 leading-relaxed">{t("support.body")}</p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={KOFI.url}
                target="_blank"
                rel="noreferrer"
                className="btn-ember px-7 py-3 font-bebas tracking-[0.25em] text-[14px] inline-flex items-center gap-2"
                data-testid="support-donate-btn"
              >
                <Heart size={14} /> {t("support.cta_donate")}
              </a>
              <button
                onClick={share}
                className="btn-gold px-7 py-3 font-bebas tracking-[0.25em] text-[14px] inline-flex items-center gap-2"
                data-testid="support-share-btn"
              >
                <Share2 size={14} /> {t("support.cta_share")}
              </button>
            </div>

            <div className="pt-2 text-[12px] font-bebas tracking-[0.25em] text-ink-2">
              <span className="inline-block w-2 h-2 bg-ember rounded-full pulse-dot mr-2 align-middle" />
              {t("support.status")}
            </div>
          </div>

          <div className="lg:col-span-2 p-6 md:p-8 glass">
            <div className="font-cinzel text-[10px] tracking-[0.4em] text-gold mb-4">{t("support.why_title")}</div>
            <ul className="space-y-3">
              {["why_1", "why_2", "why_3", "why_4"].map((k, i) => {
                const Icon = icons[i];
                return (
                  <li key={k} className="flex items-start gap-3 text-ink/90">
                    <span className="mt-0.5 p-2 border border-gold/30 text-gold"><Icon size={14} /></span>
                    <span className="leading-snug">{t(`support.${k}`)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="gold-divider my-6" />
            <p className="font-serif-x italic text-ink-2 text-sm">{t("support.tagline")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
