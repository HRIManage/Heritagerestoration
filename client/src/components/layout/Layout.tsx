import { ReactNode, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import Header from "./Header";
import Footer from "./Footer";
import MobileCallBar from "./MobileCallBar";

interface LayoutProps {
  children: ReactNode;
}

/**
 * The site's header, footer and phone call bar. App.tsx renders this once,
 * outside the per-page loading boundary, so it stays mounted while visitors
 * move between pages and the logo never blinks out and back in.
 */
/**
 * Sister-site motion: the thin line in front of every small label
 * (.overline-label) draws in from the left as it scrolls into view. Watches
 * the page for labels added by later route changes. Skipped entirely for
 * visitors who ask for reduced motion, so the lines simply show.
 */
function useLabelLineDraw() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("line-draw-ready");
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    const watch = () =>
      document.querySelectorAll(".overline-label:not(.is-drawn)").forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("line-draw-ready");
    };
  }, []);
}

/**
 * Sister-site scroll motion on every page: as each section (after the page's
 * first, the hero) scrolls into view, its content glides up into place tied to
 * the scroll position, so pages move as one continuous flow instead of
 * pop-ins. Only the section's content moves, never the section itself, so
 * backgrounds stay joined. New sections (route changes, lazy-loaded pages) are
 * picked up as they appear. Reduced motion skips it.
 */
function useSectionFlow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main || !("MutationObserver" in window)) return;
    const dist = window.matchMedia("(max-width: 767px)").matches ? 28 : 64;
    const done = new Map<HTMLElement, gsap.core.Tween[]>();
    let timer: number | undefined;

    const run = () => {
      // drop tweens of sections that left the page (route change)
      done.forEach((tweens, section) => {
        if (!section.isConnected) {
          tweens.forEach(t => { t.scrollTrigger?.kill(); t.kill(); });
          done.delete(section);
        }
      });
      const sections = Array.from(main.querySelectorAll<HTMLElement>("section")).filter(
        s => !s.classList.contains("sr-only") && !s.parentElement?.closest("section")
      );
      let added = false;
      sections.forEach((section, index) => {
        // first section is the hero; data-no-flow marks pinned/sticky sections
        if (index === 0 || done.has(section) || section.hasAttribute("data-no-flow")) return;
        const tweens = Array.from(section.children)
          .filter((el): el is HTMLElement => el instanceof HTMLElement && el.getBoundingClientRect().height > 0)
          .map((el, i) =>
            gsap.fromTo(
              el,
              { y: dist + i * 14 },
              { y: 0, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 40%", scrub: 1 } }
            )
          );
        done.set(section, tweens);
        added = true;
      });
      if (added) ScrollTrigger.refresh();
    };

    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 250);
    };
    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(main, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      mo.disconnect();
      done.forEach(tweens => tweens.forEach(t => { t.scrollTrigger?.kill(); t.revert(); }));
    };
  }, []);
}

export function SiteShell({ children }: LayoutProps) {
  useLabelLineDraw();
  useSectionFlow();
  return (
    <div className="min-h-screen bg-white text-[#3F4143] flex flex-col">
      <Header />

      {/* Main content */}
      <main className="flex-1">{children}</main>

      <Footer />

      {/* keeps the footer from sitting under the pinned call bar on phones */}
      <div className="lg:hidden h-[56px]" style={{ marginBottom: "env(safe-area-inset-bottom)" }} aria-hidden="true" />
      <MobileCallBar />
    </div>
  );
}

/**
 * Pages still wrap themselves in <Layout>. The shell around them now comes from
 * SiteShell in App.tsx, so this only passes the page content through.
 */
export default function Layout({ children }: LayoutProps) {
  return <>{children}</>;
}
