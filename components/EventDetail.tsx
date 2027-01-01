import { WEDDING_CONFIG } from "@/config/wedding";
import FadeUp from "./FadeUp";

export default function EventDetail() {
  return (
    <section id="section-acara" className="py-20 px-6 bg-ivory">
      <FadeUp className="max-w-3xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <p className="uppercase tracking-[0.25em] text-xs font-medium text-gold-dark">
            Rangkaian Acara
          </p>
          <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-sage">
            Waktu &amp; Tempat
          </h3>
          <p className="text-sm text-sage/80 max-w-md mx-auto">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
            menyelenggarakan acara pernikahan kami pada:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WEDDING_CONFIG.events.map((event) => (
            <div
              key={event.title}
              className="bg-white rounded-3xl p-8 border border-gold/30 shadow-lg shadow-sage/5 text-center space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-sage-soft text-sage flex items-center justify-center mx-auto text-lg">
                  <i className={event.icon} />
                </div>
                <h4 className="font-serif text-3xl font-semibold text-sage">
                  {event.title}
                </h4>
                <div className="w-16 mx-auto divider-gold" />
                <p className="font-semibold text-sm text-sage-dark">{event.date}</p>
                <p className="text-sm text-gold-dark font-medium">{event.time}</p>
                <div className="text-sm text-sage/80 leading-relaxed pt-2">
                  <p className="font-semibold text-sage">{event.venue}</p>
                  <p className="text-xs mt-1">{event.address}</p>
                </div>
              </div>
              <div className="pt-4">
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-sage hover:bg-sage-dark text-ivory text-xs sm:text-sm font-medium transition-colors shadow-xs"
                >
                  <i className="fa-solid fa-location-dot text-gold-light" />
                  Lihat Lokasi (Google Maps)
                </a>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
