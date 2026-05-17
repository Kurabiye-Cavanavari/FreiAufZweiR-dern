import React from "react";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-0"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-testid="cinematic-loader"
    >
      <div className="relative">
        <img
          src="/assets/sticker.png"
          alt="Asphalt Odyssey"
          className="w-40 h-40 md:w-56 md:h-56 spin-slow opacity-90"
        />
        <div className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 80px 10px rgba(212,164,55,0.25) inset" }} />
      </div>
      <div className="absolute bottom-12 left-0 right-0 text-center font-cinzel text-xs tracking-[0.4em] text-gold">
        ASPHALT · ODYSSEY
      </div>
    </motion.div>
  );
}
