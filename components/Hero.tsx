import { WEDDING_CONFIG } from "@/config/wedding";
import CouplePhoto from "./CouplePhoto";
import FadeUp from "./FadeUp";

export default function Hero() {
  const { couple, displayDate, quote } = WEDDING_CONFIG;

  return (
    <section
      id="section-sampul"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center bg-ivory bg-pattern overflow-hidden"
    >
      {/* Dekorasi lingkaran latar */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sage/5 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <FadeUp className="relative z-10 max-w-xl w-full mx-auto space-y-6">
        <p className="uppercase tracking-[0.3em] text-xs font-medium text-gold-dark">
          Walimatul &apos;Ursy
        </p>

        <div className="mx-auto w-56 h-72 sm:w-64 sm:h-80 rounded-t-full rounded-b-3xl border-2 border-gold/60 p-2 bg-white shadow-xl shadow-sage/10">
          <div className="w-full h-full rounded-t-full rounded-b-2xl bg-sage/10 overflow-hidden relative flex flex-col items-center justify-center text-sage">
            <CouplePhoto />
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-sage leading-tight">
            {couple.brideFullName}
            <span className="block text-2xl sm:text-3xl text-gold italic font-normal my-1">
              &amp;
            </span>
            {couple.groomFullName}
          </h2>
          <p className="text-sm sm:text-base tracking-[0.15em] uppercase font-medium text-sage-light pt-2">
            {displayDate}
          </p>
        </div>

        <div className="w-32 mx-auto divider-gold" />

        <blockquote className="max-w-md mx-auto text-sm sm:text-base text-sage/85 leading-relaxed font-serif italic px-2">
          &quot;{quote.text}&quot;
          <footer className="not-italic font-sans text-xs tracking-wider uppercase text-gold-dark mt-3 font-semibold">
            — {quote.source} —
          </footer>
        </blockquote>
      </FadeUp>
    </section>
  );
}
