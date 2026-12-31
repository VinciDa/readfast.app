import StoreButtons from "./StoreButtons";
import PhoneMockup from "./PhoneMockup";

const floatingBadges = [
  { icon: "⚡", text: "3× Faster Reading Speed" },
  { icon: "🧠", text: "ADHD-Friendly" },
  { icon: "📊", text: "Track Your Reading Speed" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain">
      <div className="max-w-7xl mx-auto w-full px-5 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <p className="text-xs tracking-[0.25em] uppercase text-muted font-mono">
              Speed Reading · Reading Comprehension · PDF Reader
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.08] tracking-tight">
              Read 3× Faster.
              <br />
              <span className="text-accent">Retain What Matters.</span>
            </h1>

            <p className="text-lg text-muted max-w-lg mx-auto lg:mx-0 leading-relaxed">
              ReadFast uses RSVP technology to train your reading speed from
              200 to 600+ WPM — eliminating skimming so every word lands with
              full reading comprehension.
            </p>

            <div>
              <StoreButtons
                utmContent="hero_cta"
                className="justify-center lg:justify-start"
              />
              <p className="text-xs text-muted mt-3">
                Free to download · No ads · No data collection
              </p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mt-2">
              {floatingBadges.map((badge) => (
                <span
                  key={badge.text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-alt border border-border text-xs text-muted"
                >
                  <span>{badge.icon}</span>
                  {badge.text}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-5 h-5 text-muted"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>
    </section>
  );
}
