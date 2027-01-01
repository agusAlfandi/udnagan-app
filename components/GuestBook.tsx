import type { Attendance, Wish } from "@/lib/wishes";

export type GuestBookStatus = "loading" | "ready" | "error";

const badgeStyle: Record<Attendance, string> = {
  Hadir: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Tidak Hadir": "bg-rose-100 text-rose-800 border-rose-200",
  "Masih Ragu": "bg-amber-100 text-amber-800 border-amber-200",
};

const emptyText: Record<GuestBookStatus, string> = {
  loading: "Memuat ucapan...",
  ready: "Jadilah yang pertama mengirim ucapan.",
  error: "Ucapan belum dapat dimuat. Silakan muat ulang halaman.",
};

const relativeTime = new Intl.RelativeTimeFormat("id", { numeric: "always" });

function formatTime(createdAt: string) {
  const minutes = Math.floor((Date.now() - Date.parse(createdAt)) / 60_000);
  if (minutes < 1) return "Baru saja";
  if (minutes < 60) return relativeTime.format(-minutes, "minute");
  if (minutes < 1440) {
    return relativeTime.format(-Math.floor(minutes / 60), "hour");
  }
  return relativeTime.format(-Math.floor(minutes / 1440), "day");
}

export default function GuestBook({
  wishes,
  status,
}: {
  wishes: Wish[];
  status: GuestBookStatus;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h4 className="font-serif text-2xl font-semibold text-sage">
          Ucapan &amp; Doa
        </h4>
        <span className="text-xs font-medium bg-sage text-gold-light px-3 py-1 rounded-full">
          {wishes.length} Ucapan
        </span>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
        {wishes.length === 0 && (
          <p className="text-center text-sm text-sage/60 py-6">
            {emptyText[status]}
          </p>
        )}
        {wishes.map((wish) => (
          <div
            key={wish.id}
            className="bg-white rounded-2xl p-4 border border-gold/25 shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-sm text-sage-dark min-w-0 break-words">
                {wish.name}
              </p>
              <span
                className={`shrink-0 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeStyle[wish.attendance]}`}
              >
                {wish.attendance}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-sage/85 leading-relaxed break-words">
              {wish.message}
            </p>
            <p className="text-[10px] text-sage/50">{formatTime(wish.createdAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
