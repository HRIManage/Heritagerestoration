import { useEffect, useRef, useState } from "react";

export type JourneyStep = { step: string; title: string; items: { label: string; text: string }[] };

/**
 * Restoration steps as one clear top-to-bottom sequence (first built as
 * "The Journey" on the Fire page; also used for the homepage steps).
 * The section carries data-no-flow so the page-wide scroll glide (Layout.tsx)
 * never moves it, which could stop the step list from sticking.
 * Desktop: the step list sits pinned on the left and lights up as each step
 * scrolls past; clicking a title jumps to it. Phones: a single numbered
 * column. Every step's text is shown in full; nothing is hidden behind hover.
 */
export default function RestorationJourney({
  steps,
  eyebrow,
  title,
  intro,
  id,
  className = "bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F5F0_10%,#F7F5F0_90%,#FFFFFF_100%)]",
}: {
  steps: JourneyStep[];
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const jumpTo = (i: number) => {
    const el = stepRefs.current[i];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 160;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id={id} data-no-flow className={`${className} py-20 md:py-28`}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* intro + step index */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[150px]">
              {eyebrow && <p className="mb-3 text-[15px] font-semibold text-[#44781a]">{eyebrow}</p>}
              <h2 className="font-serif text-[34px] font-bold leading-[1.08] text-[#1f2a24] md:text-[44px]">
                {title}
              </h2>
              {intro && <p className="mt-4 text-[16px] leading-relaxed text-[#3F4143]/80">{intro}</p>}
              <ol className="mt-8 hidden space-y-1 lg:block">
                {steps.map((s, i) => {
                  const on = i === active;
                  return (
                    <li key={s.step}>
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-current={on ? "step" : undefined}
                        className={`relative flex w-full items-baseline gap-3 px-3 py-2 text-left text-[14.5px] leading-snug transition-colors duration-300 ${
                          on ? "bg-white text-[#173d24] shadow-[0_4px_14px_rgba(23,61,36,0.08)]" : "text-[#3F4143]/80 hover:text-[#173d24]"
                        }`}
                      >
                        <span className={`font-serif text-[13px] tabular-nums ${on ? "text-[#44781a]" : "text-[#3F4143]/80"}`}>
                          {s.step.padStart(2, "0")}
                        </span>
                        <span className={on ? "font-bold" : "font-medium"}>{s.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* steps */}
          <ol className="relative lg:col-span-8">
            {/* connecting rail behind the numbers */}
            <span aria-hidden="true" className="absolute bottom-8 left-[23px] top-8 w-px bg-[#173d24]/15 md:left-[27px]" />
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li
                  key={s.step}
                  ref={el => { stepRefs.current[i] = el; }}
                  data-index={i}
                  className="relative grid grid-cols-[48px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[56px_1fr] md:gap-8"
                >
                  <span
                    className={`relative z-10 grid h-12 w-12 place-items-center font-serif text-[18px] font-bold transition-colors duration-500 md:h-14 md:w-14 md:text-[20px] ${
                      on ? "bg-[#173d24] text-[#8DBD42]" : "bg-white text-[#173d24] shadow-[0_0_0_1px_rgba(23,61,36,0.15)]"
                    }`}
                  >
                    {s.step}
                  </span>
                  <div className="pt-1.5 md:pt-2.5">
                    <h3 className="font-serif text-[22px] font-bold leading-snug text-[#1f2a24] md:text-[25px]">
                      {s.title}
                    </h3>
                    <div className={`mt-5 grid gap-px bg-[#E6E1D7] ${s.items.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {s.items.map((sub, k) => (
                        <div
                          key={sub.label}
                          className={`bg-white p-5 md:p-6 ${s.items.length === 3 && k === 2 ? "sm:col-span-2" : ""}`}
                        >
                          <p className="text-[15px] font-bold text-[#173d24]">{sub.label}</p>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#3F4143]/80">{sub.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

