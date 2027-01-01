import { WEDDING_CONFIG } from "@/config/wedding";
import FadeUp from "./FadeUp";

export default function LoveStory() {
  const { loveStory } = WEDDING_CONFIG;

  return (
    <section
      id="section-cerita"
      className="py-20 px-6 bg-sage-soft/60 border-y border-gold/15"
    >
      <FadeUp className="max-w-3xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <p className="uppercase tracking-[0.25em] text-xs font-medium text-gold-dark">
            Perjalanan Cinta
          </p>
          <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-sage">
            Cerita Kami
          </h3>
        </div>

        <div className="space-y-4 max-w-xl mx-auto">
          {loveStory.map((story, index) => (
            <div
              key={story.title}
              className="bg-white/90 rounded-2xl p-5 border border-gold/25 flex gap-4 items-start"
            >
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                  index === loveStory.length - 1
                    ? "bg-gold text-sage-dark"
                    : "bg-sage text-gold-light"
                }`}
              >
                {story.year}
              </span>
              <div>
                <h4 className="font-serif text-xl font-semibold text-sage">
                  {story.title}
                </h4>
                <p className="text-xs sm:text-sm text-sage/80 mt-1 leading-relaxed">
                  {story.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
