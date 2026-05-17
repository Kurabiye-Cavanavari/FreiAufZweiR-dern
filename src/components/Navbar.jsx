import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { KOFI } from "../config";

export default function Navbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const nav = [
    { to: "/", label: t("nav.home") },
    { to: "/route", label: t("nav.route") },
    { to: "/gallery", label: t("nav.gallery") },
    { to: "/story", label: t("nav.story") },
    { to: "/community", label: t("nav.community") },
    { to: "/support", label: t("nav.support") },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="glass">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group" data-testid="nav-logo">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-gold/40 blur-md opacity-60 sticker-pulse pointer-events-none" />
              <img
                src="/assets/sticker.png"
                alt=""
                className="relative w-10 h-10 rounded-full ring-1 ring-gold/40 group-hover:ring-gold transition-all sticker-float"
              />
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="font-display text-[15px] tracking-widest text-ink">ASPHALT ODYSSEY</div>
              <div className="font-cinzel text-[9px] tracking-[0.35em] text-gold/70">FREIAUFZWEIRÄDERN</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" data-testid="nav-desktop">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                data-testid={`nav-${n.to.replace("/", "") || "home"}`}
                className={`font-bebas text-[14px] tracking-[0.22em] transition-colors ${
                  pathname === n.to ? "text-gold" : "text-ink/80 hover:text-gold"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href={KOFI.url}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex btn-ember px-4 py-2 text-[12px] font-bebas tracking-[0.22em]"
              data-testid="nav-donate-btn"
            >
              {t("support.cta_donate")}
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden text-ink"
              aria-label="menu"
              data-testid="nav-mobile-toggle"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t border-gold/15 bg-bg-0/95" data-testid="nav-mobile-menu">
            <div className="px-5 py-4 flex flex-col gap-3">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`font-bebas text-base tracking-[0.22em] ${pathname === n.to ? "text-gold" : "text-ink/85"}`}
                >
                  {n.label}
                </Link>
              ))}
              <a
                href={KOFI.url}
                target="_blank"
                rel="noreferrer"
                className="btn-ember px-4 py-2 text-[12px] font-bebas tracking-[0.22em] inline-block w-fit"
              >
                {t("support.cta_donate")}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
