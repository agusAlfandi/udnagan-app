import { WEDDING_CONFIG } from "@/config/wedding";
import CopyButton from "./CopyButton";
import FadeUp from "./FadeUp";

export default function DigitalGift() {
  return (
    <section id="section-kado" className="py-20 px-6 bg-ivory">
      <FadeUp className="max-w-2xl mx-auto space-y-8 text-center">
        <div className="space-y-2">
          <p className="uppercase tracking-[0.25em] text-xs font-medium text-gold-dark">
            Tanda Kasih
          </p>
          <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-sage">
            Amplop Digital
          </h3>
          <p className="text-sm text-sage/80 max-w-md mx-auto">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
            jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya
            secara cashless melalui:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          {WEDDING_CONFIG.bankAccounts.map((account) => (
            <div
              key={account.number}
              className="bg-linear-to-br/srgb from-sage to-sage-dark text-ivory rounded-3xl p-6 shadow-xl border border-gold/30 text-left flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-semibold tracking-wider text-gold-light">
                  {account.bankName}
                </span>
                <i className="fa-solid fa-building-columns text-ivory/40 text-xl" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest text-ivory/60">
                  Nomor Rekening
                </p>
                <p className="font-mono text-xl sm:text-2xl tracking-wider font-semibold text-white">
                  {account.number}
                </p>
                <p className="text-xs text-ivory/85 pt-1">
                  a.n. <span className="font-medium">{account.holder}</span>
                </p>
              </div>
              <CopyButton number={account.number} />
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
