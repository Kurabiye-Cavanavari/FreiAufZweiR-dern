import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { SOCIAL, SITE } from "../config";

const TikTok = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M19.6 6.7a4.7 4.7 0 0 1-3.3-1.4 4.7 4.7 0 0 1-1.4-3.3h-3v13.7a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .9.1V9.9a5.8 5.8 0 1 0 4.8 5.7V9.4c1.2.9 2.7 1.4 4.2 1.4V7.8c-.4 0-.9-.5-1.5-1.1z" />
  </svg>
);

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="relative mt-24 border-t border-gold/15 bg-bg-1" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-14 grid md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src="/assets/sticker.png" alt="" className="w-12 h-12 rounded-full ring-1 ring-gold/40" />
            <div>
              <div className="font-display text-base tracking-widest text-ink">{SITE.brand.toUpperCase()}</div>
              <div className="font-cinzel text-[9px] tracking-[0.35em] text-gold/70">{SITE.tagline}</div>
            </div>
          </div>
          <p className="font-serif-x italic text-ink-2 text-sm leading-relaxed">{t("footer.tagline")}</p>
        </div>

        <div>
          <div className="font-bebas tracking-[0.25em] text-[12px] text-gold mb-4">{t("footer.follow")}</div>
          <div className="flex items-center gap-3">
            <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" className="p-2 border border-gold/30 hover:border-gold hover:text-gold transition-colors" data-testid="social-instagram">
              <Instagram size={16} />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" className="p-2 border border-gold/30 hover:border-gold hover:text-gold transition-colors" data-testid="social-facebook">
              <Facebook size={16} />
            </a>
            <a href={SOCIAL.tiktok} target="_blank" rel="noreferrer" className="p-2 border border-gold/30 hover:border-gold hover:text-gold transition-colors" data-testid="social-tiktok">
              <TikTok />
            </a>
            <a href={SOCIAL.youtube} target="_blank" rel="noreferrer" className="p-2 border border-gold/30 hover:border-gold hover:text-gold transition-colors" data-testid="social-youtube">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div>
          <div className="font-bebas tracking-[0.25em] text-[12px] text-gold mb-4">EXPEDITION</div>
          <ul className="space-y-2 text-sm text-ink-2">
            <li><Link to="/route" className="hover:text-gold">/ Route</Link></li>
            <li><Link to="/story" className="hover:text-gold">/ Story</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">/ Gallery</Link></li>
            <li><Link to="/community" className="hover:text-gold">/ Community</Link></li>
            <li><Link to="/support" className="hover:text-gold">/ Support</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-bebas tracking-[0.25em] text-[12px] text-gold mb-4">{t("footer.language")}</div>
          <p className="text-sm text-ink-2">26 languages · 26 cultures · one road.</p>
        </div>
      </div>
      <div className="border-t border-gold/10">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-ink-2">
          <span>© {new Date().getFullYear()} {t("footer.brand_line")}</span>
          <span className="font-cinzel tracking-[0.3em] text-gold/60">120 · 25K · 26 · 1</span>
        </div>
      </div>
    </footer>
  );
}
