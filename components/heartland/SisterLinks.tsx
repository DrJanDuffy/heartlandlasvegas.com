import { sisterLinks } from "@/lib/heartland-site";

export default function SisterLinks() {
  return (
    <section className="heartland-section py-16 md:py-20 bg-ink border-y border-white/10">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <p className="luxury-eyebrow mb-4 text-champagne-light">
          Nearby resources
        </p>
        <h2 className="font-display text-display-md text-bone mb-8">
          Related Tule Springs resources
        </h2>
        <ul className="space-y-4 text-left inline-block">
          {sisterLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group inline-flex items-center text-champagne-light font-medium tracking-wide hover:text-bone transition-colors"
                rel="noopener noreferrer"
              >
                <span
                  className="mr-3 h-px w-6 bg-champagne transition-all group-hover:w-10"
                  aria-hidden="true"
                />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
