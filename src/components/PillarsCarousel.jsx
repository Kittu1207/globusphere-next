'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Lock,
  Server,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';

const PILLARS = [
  {
    title: 'Cloud Service',
    matches: ['Cloud Service', 'Cloud Services'],
    description: 'Build and run secure, scalable cloud environments.',
    icon: Cloud,
  },
  {
    title: 'IT Infrastructure',
    matches: ['IT Infrastructure', 'Infrastructure'],
    description: 'Reliable, high-performance infrastructure for your business.',
    icon: Server,
  },
  {
    title: 'Backup & Disaster Recovery',
    matches: ['Backup & Disaster Recovery', 'Backup and Disaster Recovery'],
    description: 'Stay prepared. Keep your business running.',
    icon: ShieldCheck,
  },
  {
    title: 'AI, Data & Automation',
    matches: ['AI, Data & Automation', 'AI, Data and Automation'],
    description: 'Turn your data into insights and real business value.',
    icon: Cpu,
  },
  {
    title: 'Cybersecurity & IAM',
    matches: ['Cybersecurity & IAM', 'Cybersecurity and IAM'],
    description: 'Keep your business and data safe.',
    icon: Lock,
  },
  {
    title: 'Managed Services & FinOps',
    matches: ['Managed Services & FinOps', 'Managed Services'],
    description: 'Run smarter and get more value from your technology.',
    icon: TrendingDown,
  },
];

export default function PillarsCarousel({ services }) {
  const trackRef = useRef(null);
  const interactionRef = useRef({ pointer: false, focus: false });

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector('[data-pillar-card]');
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const distance = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : track.clientWidth;

    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const track = trackRef.current;
      if (
        !track ||
        interactionRef.current.pointer ||
        interactionRef.current.focus ||
        document.hidden ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 1) return;

      if (track.scrollLeft >= maxScroll - 1) {
        track.scrollTo({ left: 0, behavior: 'instant' });
        return;
      }

      const firstCard = track.querySelector('[data-pillar-card]');
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const distance = firstCard
        ? firstCard.getBoundingClientRect().width + gap
        : track.clientWidth;

      track.scrollBy({ left: distance, behavior: 'smooth' });
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="services"
      className="bg-transparent py-14 text-white sm:py-16 lg:py-[90px]"
      onMouseEnter={() => {
        interactionRef.current.pointer = true;
      }}
      onMouseLeave={() => {
        interactionRef.current.pointer = false;
      }}
      onFocusCapture={() => {
        interactionRef.current.focus = true;
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          interactionRef.current.focus = false;
        }
      }}
    >
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-8 text-center sm:mb-10 lg:mb-[50px]">
          <p className="mb-4 text-base font-light text-white/65">GlobusPhere</p>
          <h2 className="text-[28px] font-normal leading-tight text-white sm:text-[36px] md:text-[45px]">
            Six Pillars Of Excellence
          </h2>
        </div>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Scroll pillars left"
          aria-controls="pillars-track"
          onClick={() => scroll(-1)}
          className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#060913]/80 text-white backdrop-blur transition hover:bg-[#060913] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68bd48]"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        </button>

        <div className="mx-auto w-full max-w-[1140px] px-6 lg:px-[15px]">
          <div
            id="pillars-track"
            ref={trackRef}
            role="region"
            aria-label="Six pillars"
            tabIndex={0}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 lg:gap-10"
          >
            {PILLARS.map((pillar) => {
              const service = services.find((item) =>
                pillar.matches.includes(item.title?.trim())
              );
              const Icon = pillar.icon;
              const cardClassName =
                'flex min-h-[300px] min-w-[280px] basis-[calc((100%-5rem)/3)] snap-start flex-none flex-col items-center rounded-xl border border-white/15 border-b-4 border-b-[#68bd48] bg-white/10 px-6 pb-8 pt-10 text-center backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(104,189,72,0.4)] motion-reduce:transition-none sm:min-h-[350px] sm:px-[35px] sm:pb-[50px] sm:pt-[58px] max-md:basis-[calc((100%-1.5rem)/2)] max-md:min-w-0 max-sm:basis-full';

              const content = (
                <>
                  <Icon
                    aria-hidden="true"
                    className="mb-6 h-12 w-12 shrink-0 text-white sm:mb-[30px] sm:h-16 sm:w-16"
                    strokeWidth={1.7}
                  />
                  <h3 className="mb-4 px-2 text-xl font-normal leading-[1.15] text-white sm:mb-[23px] sm:text-[23px]">
                    {pillar.title}
                  </h3>
                  <p className="text-base leading-6 text-white/75">
                    {pillar.description}
                  </p>
                </>
              );

              return service ? (
                <Link
                  key={pillar.title}
                  data-pillar-card
                  href={`/services/${service.slug}`}
                  className={`${cardClassName} hover:border-[#4f9e36] focus-visible:-translate-y-1 focus-visible:shadow-[0_0_32px_rgba(104,189,72,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68bd48] focus-visible:ring-offset-2`}
                >
                  {content}
                </Link>
              ) : (
                <article
                  key={pillar.title}
                  data-pillar-card
                  className={cardClassName}
                >
                  {content}
                </article>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          aria-label="Scroll pillars right"
          aria-controls="pillars-track"
          onClick={() => scroll(1)}
          className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#060913]/80 text-white backdrop-blur transition hover:bg-[#060913] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68bd48]"
        >
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
