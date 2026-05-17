import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../i18n";
import { Globe, ChevronDown } from "lucide-react";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES.find((l) => l.code === "en");

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-3 py-1.5 border border-gold/30 text-ink/85 hover:text-gold hover:border-gold transition-colors"
        data-testid="lang-switch-btn"
      >
        <Globe size={14} />
        <span className="font-bebas tracking-[0.2em] text-[12px]">{current?.code.toUpperCase()}</span>
        <ChevronDown size={12} />
      </button>
      {open && (
        <div
          className="absolute right-0 mt-2 max-h-[60vh] overflow-y-auto glass min-w-[200px] py-2"
          data-testid="lang-switch-menu"
        >
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => change(l.code)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-left text-sm hover:bg-gold/10 ${
                l.code === current?.code ? "text-gold" : "text-ink/85"
              }`}
              data-testid={`lang-${l.code}`}
            >
              <span className="text-base">{l.flag}</span>
              <span className="flex-1">{l.label}</span>
              <span className="font-bebas tracking-widest text-[11px] opacity-60">{l.code.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
