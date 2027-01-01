"use client";

import { useEffect, useState } from "react";
import type { Wish } from "@/lib/wishes";
import FadeUp from "./FadeUp";
import GuestBook, { type GuestBookStatus } from "./GuestBook";
import RsvpForm from "./RsvpForm";

/** Section RSVP: menghubungkan form dengan daftar ucapan. */
export default function Rsvp() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [status, setStatus] = useState<GuestBookStatus>("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/wishes", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<Wish[]>;
      })
      .then((saved) => {
        // Pertahankan ucapan yang terkirim selagi daftar masih dimuat
        setWishes((current) => [
          ...current.filter((wish) => !saved.some((s) => s.id === wish.id)),
          ...saved,
        ]);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, []);

  return (
    <section
      id="section-ucapan"
      className="py-20 px-6 bg-sage-soft/50 border-t border-gold/15"
    >
      <FadeUp className="max-w-xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <p className="uppercase tracking-[0.25em] text-xs font-medium text-gold-dark">
            Konfirmasi &amp; Doa
          </p>
          <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-sage">
            RSVP &amp; Buku Tamu
          </h3>
          <p className="text-sm text-sage/80">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>
        </div>

        <RsvpForm onSent={(wish) => setWishes((current) => [wish, ...current])} />
        <GuestBook wishes={wishes} status={status} />
      </FadeUp>
    </section>
  );
}
