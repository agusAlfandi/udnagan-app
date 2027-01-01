"use client";

import { Suspense } from "react";
import { WEDDING_CONFIG } from "@/config/wedding";
import GuestName from "./GuestName";
import { useInvitation } from "./InvitationProvider";

const DEFAULT_GUEST = "Tamu Undangan";

export default function Cover() {
  const { opened, openInvitation } = useInvitation();
  const { groomNickname, brideNickname } = WEDDING_CONFIG.couple;

  return (
    <div
      id="cover-overlay"
      data-opened={opened}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sage text-ivory px-6 text-center bg-pattern"
    >
      {/* Bingkai ornamen tipis */}
      <div className="absolute inset-4 sm:inset-8 border border-gold/40 rounded-3xl pointer-events-none" />
      <div className="absolute inset-6 sm:inset-10 border border-gold/20 rounded-2xl pointer-events-none" />

      <div className="relative z-10 max-w-md w-full flex flex-col items-center space-y-6">
        <p className="uppercase tracking-[0.25em] text-xs sm:text-sm text-gold-light font-medium">
          The Wedding of
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-wide text-ivory leading-tight">
          {groomNickname} <br className="sm:hidden" />{" "}
          <span className="text-gold italic font-normal">&amp;</span>{" "}
          {brideNickname}
        </h1>

        <div className="w-24 divider-gold" />

        <div className="space-y-1.5 py-2">
          <p className="text-xs sm:text-sm text-ivory/80">
            Kepada Yth. Bapak/Ibu/Saudara/i:
          </p>
          <div className="inline-block bg-sage-dark/60 border border-gold/30 rounded-2xl px-6 py-3 shadow-inner">
            <p className="font-serif text-2xl sm:text-3xl text-gold-light font-medium tracking-wide break-words">
              <Suspense fallback={DEFAULT_GUEST}>
                <GuestName fallback={DEFAULT_GUEST} />
              </Suspense>
            </p>
          </div>
          <p className="text-[11px] text-ivory/60 pt-1 italic">
            Mohon maaf apabila ada kesalahan penulisan nama/gelar
          </p>
        </div>

        <button
          type="button"
          onClick={openInvitation}
          className="group relative inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-sage-dark font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <i className="fa-regular fa-envelope-open text-base transition-transform group-hover:rotate-12" />
          <span>Buka Undangan</span>
        </button>
      </div>
    </div>
  );
}
