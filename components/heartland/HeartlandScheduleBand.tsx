import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import {
  calendlyEvents,
  type CalendlyEventKey,
} from "@/lib/calendly-config";
import { nap } from "@/lib/contact";

type HeartlandScheduleBandProps = {
  heading?: string;
  intro?: string;
  inlineEvent?: CalendlyEventKey;
  popupEvent?: CalendlyEventKey;
  tone?: "bone" | "ink";
};

export default function HeartlandScheduleBand({
  heading = "Schedule with Dr. Jan Duffy",
  intro = "Book the Heartland path that fits — a 15-minute strategy call, a 30-minute buyer consultation, or an on-site showing.",
  inlineEvent = "buyerConsultation",
  popupEvent = "showing",
  tone = "ink",
}: HeartlandScheduleBandProps) {
  const inline = calendlyEvents[inlineEvent];
  const popup = calendlyEvents[popupEvent];
  const isInk = tone === "ink";

  return (
    <section
      className={`py-16 md:py-20 ${isInk ? "bg-ink text-bone" : "bg-bone text-ink"}`}
      aria-labelledby="heartland-schedule-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="luxury-rule mx-auto mb-5" aria-hidden="true" />
          <p
            className={`luxury-eyebrow mb-3 ${isInk ? "text-champagne-light" : ""}`}
          >
            Calendly · {nap.shortName}
          </p>
          <h2
            id="heartland-schedule-heading"
            className="font-display text-display-md mb-4"
          >
            {heading}
          </h2>
          <p
            className={`text-lg leading-relaxed ${isInk ? "text-bone/75" : "text-stone"}`}
          >
            {intro}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-10 max-w-5xl mx-auto">
          {(
            [
              calendlyEvents.marketStrategy,
              calendlyEvents.buyerConsultation,
              calendlyEvents.showing,
            ] as const
          ).map((event) => (
            <article
              key={event.key}
              className={`border p-6 flex flex-col h-full ${
                isInk
                  ? "border-white/15 bg-ink-soft"
                  : "border-ink/10 bg-white"
              }`}
            >
              <p className="luxury-eyebrow mb-3 text-champagne">
                {event.durationMin} min
              </p>
              <h3 className="font-display text-xl mb-3 min-h-[3.5rem]">
                {event.name}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-5 flex-1 ${isInk ? "text-bone/65" : "text-stone"}`}
              >
                {event.useWhen}
              </p>
              <CalendlyButton
                url={event.url}
                text={`Book ${event.durationMin} min`}
                className={
                  event.key === popupEvent
                    ? "btn-luxury-primary w-full mt-auto"
                    : isInk
                      ? "btn-luxury-ghost w-full mt-auto"
                      : "btn-luxury-outline w-full mt-auto"
                }
              />
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-3xl">
          <h3
            className={`font-display text-2xl mb-4 text-center ${isInk ? "text-bone" : "text-ink"}`}
          >
            {inline.name}
          </h3>
          <CalendlyWidget url={inline.url} />
        </div>
      </div>
    </section>
  );
}
