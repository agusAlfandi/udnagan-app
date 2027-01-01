"use client";

import { useSyncExternalStore } from "react";
import { WEDDING_CONFIG } from "@/config/wedding";
import FadeUp from "./FadeUp";

const TARGET_SECONDS = new Date(WEDDING_CONFIG.targetDate).getTime() / 1000;

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

const getSecondsLeft = () =>
  Math.max(0, Math.floor(TARGET_SECONDS - Date.now() / 1000));

// Server tidak tahu jam tamu, jadi HTML awal menampilkan 00.
const getServerSecondsLeft = () => 0;

export default function Countdown() {
  const left = useSyncExternalStore(
    subscribe,
    getSecondsLeft,
    getServerSecondsLeft,
  );

  const units = [
    { label: "Hari", value: Math.floor(left / 86400) },
    { label: "Jam", value: Math.floor((left % 86400) / 3600) },
    { label: "Menit", value: Math.floor((left % 3600) / 60) },
    { label: "Detik", value: left % 60 },
  ];

  return (
    <section className="py-16 px-6 bg-sage text-ivory relative overflow-hidden">
      <FadeUp className="max-w-2xl mx-auto text-center space-y-6 relative z-10">
        <p className="uppercase tracking-[0.25em] text-xs text-gold-light">
          Menuju Hari Bahagia
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl font-medium">
          Menghitung Hari
        </h3>

        <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-md mx-auto pt-2">
          {units.map(({ label, value }) => (
            <div
              key={label}
              className="bg-sage-dark/70 border border-gold/30 rounded-2xl p-3 sm:p-4 shadow-md"
            >
              <span className="block font-serif text-3xl sm:text-4xl font-semibold text-gold-light">
                {String(value).padStart(2, "0")}
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-ivory/75">
                {label}
              </span>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
