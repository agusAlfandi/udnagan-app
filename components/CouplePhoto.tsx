"use client";

import Image from "next/image";
import { useState } from "react";
import { COUPLE_NAME, WEDDING_CONFIG } from "@/config/wedding";

/** Foto pasangan; menampilkan monogram jika fotonya gagal dimuat. */
export default function CouplePhoto() {
  const [failed, setFailed] = useState(false);
  const { photo, monogram } = WEDDING_CONFIG.couple;

  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center p-4">
        <span className="font-serif text-6xl text-gold">{monogram}</span>
        <span className="text-xs tracking-widest uppercase mt-2 text-sage/70">
          {WEDDING_CONFIG.year}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={photo}
      alt={COUPLE_NAME}
      fill
      preload
      sizes="256px"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}
