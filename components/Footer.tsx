import { COUPLE_NAME, WEDDING_CONFIG } from "@/config/wedding";

export default function Footer() {
  return (
    <footer className="py-10 px-6 text-center bg-ivory text-sage/70 text-xs space-y-2">
      <p className="font-serif text-2xl text-sage font-medium">{COUPLE_NAME}</p>
      <p>Terima kasih atas doa dan kehadiran Anda.</p>
      <p className="text-[11px] text-sage/50 pt-2">
        {WEDDING_CONFIG.year} &bull; {WEDDING_CONFIG.footerLocation}
      </p>
    </footer>
  );
}
