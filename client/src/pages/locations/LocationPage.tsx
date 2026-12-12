import type { ReactNode } from "react";
import { useParams, Link } from "wouter";
import {
  Flame,
  Droplets,
  CloudLightning,
  Boxes,
  Building2,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Plus,
  PhoneCall,
  Hammer,
  FileCheck,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/SEOHead";
import FadeIn from "@/components/ui/FadeIn";
import PageCTA from "@/components/PageCTA";
import TrustBadges from "@/components/TrustBadges";
import {
  getLocationBySlug,
  getOffice,
  pickVariant,
  LOCATIONS,
  DISPATCH_PHONE,
  DISPATCH_TEL,
  type CityLocation,
  type Office,
} from "@/data/locations";
import { BASE_URL, buildLocationSchema, getLocalFaqs, officeLabel } from "@/seo";

const HERO_IMAGE = "/photo/hero-crew-tarp.jpg";

/** Real Heritage job photos for each service card (keyed by service page). */
const SERVICE_PHOTOS: Record<string, { src: string; alt: string }> = {
  "/services/fire-restoration": { src: "/photo/card-fire.jpg", alt: "Fire-damaged kitchen before restoration, with boarded-up window" },
  "/services/water-restoration": { src: "/photo/card-water.jpg", alt: "Air movers and a dehumidifier drying a water-damaged room" },
  "/services/storm-recovery": { src: "/photo/card-storm.jpg", alt: "Tree fallen on the roof of a home after a storm" },
  "/services/contents-services": { src: "/photo/card-contents.jpg", alt: "Packed-out household contents stored in boxes in a warehouse" },
  "/commercial": { src: "/photo/svc-bg-commercial.jpg", alt: "Heritage Restoration van outside a boarded-up commercial building" },
};
const CTA_IMAGE = "/photo/hero-new.jpg";

/** Body copy never runs wider than ~70 characters, whatever the screen. */
const PROSE = "max-w-[70ch]";

/**
 * Per-city wording. Every option states the same facts in different words;
 * pickVariant() rotates them so neighbouring city pages don't read alike.
 * The city's own data (blurb, landmark, neighborhoods, ZIPs, nearby towns,
 * office) is what makes each page genuinely unique.
 */
const getCopy = (city: CityLocation, office: Office) => {
  let n = 0;
  const v = <T,>(o: [T, T, T]) => pickVariant(city.slug, o, `${n++}`);
  const o = officeLabel(office);
  return {
    heroAnswer: v([
      `Heritage Restoration provides 24/7 fire, water and storm damage restoration in ${city.name}, WA, from our ${o} — call ${DISPATCH_PHONE} any time, day or night.`,
      `Heritage Restoration's ${o} provides 24/7 fire, water and storm damage restoration for ${city.name}, WA — call ${DISPATCH_PHONE}, answered day and night.`,
      `For fire, water or storm damage in ${city.name}, WA, Heritage Restoration provides 24/7 restoration from our ${o} — call ${DISPATCH_PHONE}.`,
    ]),
    factsTitle: v([
      `Heritage Restoration in ${city.name}`,
      `${city.name} Service at a Glance`,
      `Quick Facts for ${city.name} Property Owners`,
    ]),
    servicesTitle: v([
      `Restoration Services in ${city.name}`,
      `What We Restore in ${city.name}`,
      `${city.name} Damage Restoration Services`,
    ]),
    servicesIntro: v([
      `Every service below is available to homes and businesses in ${city.name} and across ${city.county}.`,
      `Our ${office.town} crews bring these services to ${city.name} properties, from emergency work through the rebuild.`,
      `Whatever the damage at your ${city.name} property, these are the services we provide there.`,
    ]),
    localLabel: v([`Local to ${city.name}`, `${city.county}`, `Around ${city.name}`]),
    localTitle: v([
      `Restoration in ${city.name}, ${city.county}`,
      `Serving ${city.name} and Its Neighborhoods`,
      `Our Work Around ${city.name}`,
    ]),
    localLine: v([
      `Our crews work near ${city.landmark}, and Heritage is ${city.distance}.`,
      `We know the area around ${city.landmark} — Heritage is ${city.distance}.`,
      `From ${city.landmark} to ${city.neighborhoods[0] ?? `every part of ${city.name}`}, Heritage is ${city.distance}.`,
    ]),
    processTitle: v([
      "What Happens When You Call Us",
      `How a ${city.name} Restoration Works`,
      "From First Call to Finished Repair",
    ]),
    faqTitle: v([
      `${city.name} Restoration FAQs`,
      `Questions From ${city.name} Property Owners`,
      `${city.name} Restoration: Common Questions`,
    ]),
    nearbyTitle: v([
      `Also Serving Near ${city.name}`,
      "Nearby Communities We Serve",
      `Areas Around ${city.name}`,
    ]),
    nearbyIntro: v([
      `Near ${city.name}, we also serve ${city.nearby.join(", ")}.`,
      `Our ${office.town} office also covers ${city.nearby.join(", ")}.`,
      `Neighbouring ${city.name}, we serve ${city.nearby.join(", ")} and the rest of ${city.county}.`,
    ]),
    cta: v([
      { kicker: `Damage in ${city.name}?`, title: "We're Ready Around the Clock." },
      { kicker: `Need help in ${city.name} now?`, title: "Call Us Day or Night." },
      { kicker: `${city.name} emergency?`, title: "Our Crews Are on Standby." },
    ]),
    services: [
      {
        icon: <Flame size={22} />,
        title: "Fire & Smoke Restoration",
        desc: v([
          `Soot removal, odor neutralization, and structural repair in ${city.name} after fire damage. We document everything for your insurance claim.`,
          `Smoke odor removal, soot cleanup and full rebuild for fire-damaged ${city.name} homes and businesses, documented for your insurance claim.`,
          `After a fire in ${city.name}, we remove soot and smoke odor, repair the structure and document everything for your insurer.`,
        ]),
        href: "/services/fire-restoration",
        cta: "Fire restoration",
      },
      {
        icon: <Droplets size={22} />,
        title: "Water Damage Restoration",
        desc: v([
          `Emergency water extraction, structural drying, and mold prevention for ${city.name} homes and businesses using IICRC-certified methods.`,
          `Water extraction, structural drying and mold prevention for ${city.name} properties, using IICRC-certified methods.`,
          `We extract water, dry the structure and help prevent mold at ${city.name} homes and businesses, using IICRC-certified methods.`,
        ]),
        href: "/services/water-restoration",
        cta: "Water restoration",
      },
      {
        icon: <CloudLightning size={22} />,
        title: "Storm Damage Recovery",
        desc: v([
          `Emergency roof tarping, tree and debris removal, and complete structural reconstruction after Pacific Northwest storms impact ${city.name}.`,
          `Roof tarping, debris removal and structural repair for ${city.name} properties hit by Pacific Northwest storms.`,
          `When a storm hits ${city.name}, we tarp roofs, clear trees and debris, and rebuild what was damaged.`,
        ]),
        href: "/services/storm-recovery",
        cta: "Storm recovery",
      },
      {
        icon: <Boxes size={22} />,
        title: "Contents Pack-Out & Storage",
        desc: v([
          `Professional inventory, cleaning, and climate-controlled storage of your ${city.name} belongings during structural reconstruction.`,
          `We inventory, clean and store your belongings in climate-controlled storage while your ${city.name} property is rebuilt.`,
          `Your belongings are inventoried, cleaned and kept in climate-controlled storage during repairs to your ${city.name} property.`,
        ]),
        href: "/services/contents-services",
        cta: "Contents services",
      },
      {
        icon: <Building2 size={22} />,
        title: "Commercial Restoration",
        desc: v([
          `Fire, water and storm restoration and rebuild for apartments, HOAs, medical, hotels and schools in ${city.name}. One crew, one contract.`,
          `Restoration and rebuild for ${city.name} apartments, HOAs, offices, medical buildings, hotels and schools — one crew, one contract.`,
          `For ${city.name} businesses and multi-unit properties: fire, water and storm restoration and rebuild with one crew and one contract.`,
        ]),
        href: "/commercial",
        cta: "Commercial restoration",
      },
    ],
  };
};

/** Short 3-step summary (existing approved wording); the full steps live on the fire page. */
const getLocalProcess = (city: CityLocation) => [
  {
    icon: <PhoneCall size={20} />,
    title: "You Call, We Answer",
    desc: `Our emergency line is staffed 24/7 by real local dispatchers. A certified crew heads to your property in ${city.name} within minutes.`,
  },
  {
    icon: <Hammer size={20} />,
    title: "Certified Restoration",
    desc: `IICRC-certified crews perform full mitigation and rebuild in ${city.name} — extraction, drying, soot removal, and reconstruction to code.`,
  },
  {
    icon: <FileCheck size={20} />,
    title: "Insurance Handled",
    desc: `We prepare Xactimate estimates for ${city.county} claims, coordinate with your adjuster, and bill your carrier directly.`,
  },
];

/** One row of the quick-facts list. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-[#E6E1D7] py-4 last:border-b-0 sm:grid-cols-[170px_1fr] sm:gap-6">
      <dt className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#44781a]">{label}</dt>
      <dd className="text-[16px] leading-relaxed text-[#2F3335]">{children}</dd>
    </div>
  );
}

const H2 = "mt-4 font-serif text-[30px] font-bold leading-[1.1] text-[#1f2a24] md:text-[42px]";

export default function LocationPage() {
  const params = useParams();
  const city = getLocationBySlug(params.slug);

  if (!city) {
    return (
      <Layout>
        <div className="min-h-screen bg-brand-linen px-6 pb-24 pt-[160px] text-center">
          <h1 className="mb-4 font-serif text-3xl font-bold text-[#3F4143]">Service area not found</h1>
          <p className="mb-8 text-[#3F4143]/80">
            We couldn't find that location. Explore all the communities we serve.
          </p>
          <Link
            href="/service-areas"
            className="btn-3d inline-flex items-center gap-2 bg-[#8DBD42] px-6 py-3 font-bold text-[#173d24]"
          >
            View Service Areas <ArrowRight size={16} />
          </Link>
        </div>
      </Layout>
    );
  }

  const office = getOffice(city);
  const isSouth = office.key === "South";
  const copy = getCopy(city, office);
  const canonical = `${BASE_URL}/service-area/${city.slug}`;
  const pageTitle = `${city.full} Fire, Water & Storm Restoration | Heritage Restoration`;
  const metaDescription = `24/7 fire, water & storm damage restoration in ${city.full} (${city.county}), served by our ${officeLabel(office)}. Direct insurance billing. Call ${DISPATCH_PHONE}.`;
  const faqs = getLocalFaqs(city, office);
  const schema = buildLocationSchema(city, office);

  // Hub and spoke: neighbouring cities that have their own page, then back to /service-areas.
  const nearbyPages = city.nearby
    .map(n => LOCATIONS.find(l => l.name === n && l.slug !== city.slug))
    .filter((l): l is CityLocation => Boolean(l));

  return (
    <Layout>
      <SEOHead
        title={pageTitle}
        description={metaDescription}
        canonical={canonical}
        image="/photo/og-default.jpg"
        imageAlt={`Heritage Restoration crew serving ${city.full}`}
        keywords={[
          `fire damage restoration ${city.name} WA`,
          `water damage restoration ${city.name}`,
          `storm damage repair ${city.name}`,
          `${city.county} restoration company`,
        ]}
        geo={{
          region: "US-WA",
          placename: city.full,
          position: `${city.lat};${city.lng}`,
          icbm: `${city.lat}, ${city.lng}`,
        }}
        schemas={[schema]}
      />

      <div className="bg-white pt-[120px] sm:pt-[116px] lg:pt-[132px]">
        {/* 1 ── Hero ── */}
        <section className="relative overflow-hidden text-white min-h-[440px] md:min-h-[520px] lg:min-h-[calc(100svh-232px)]">
          <img
            src={HERO_IMAGE}
            alt={`Heritage Restoration crew tarping a damaged roof, serving ${city.name}, WA`}
            fetchPriority="high"
            decoding="async"
            className="hero-photo absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="hero-shade absolute inset-0" />

          <div className="relative z-10 mx-auto flex min-h-[440px] w-full max-w-[1200px] items-center px-6 py-12 md:min-h-[520px] md:py-16 lg:min-h-[calc(100svh-232px)]">
            <FadeIn direction="up" className="max-w-[720px]">
              <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/80">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <li><Link href="/" className="text-[#a9d468] hover:underline">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/service-areas" className="text-[#a9d468] hover:underline">Service Areas</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{city.name}</li>
                </ol>
              </nav>
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-[#a9d468]">
                <span className="h-px w-8 bg-[#8DBD42]" />
                {city.county} · 24/7 Emergency Service
              </p>
              <h1 className="mt-5 font-serif text-[34px] font-bold leading-[1.08] sm:text-[44px] lg:text-[58px]">
                Fire, Water &amp; Storm Damage Restoration in {city.name}, WA
              </h1>
              <p className={`mt-6 ${PROSE} text-[16px] leading-relaxed text-white/90 md:text-[18px]`}>
                {copy.heroAnswer}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`tel:${DISPATCH_TEL}`}
                  className="btn-3d inline-flex items-center justify-center gap-2.5 bg-[#8DBD42] px-7 py-4 text-[15px] font-bold text-[#173d24] transition-colors hover:bg-[#97cf4f]"
                >
                  <Phone size={17} /> Call 24/7: {DISPATCH_PHONE}
                </a>
                <Link
                  href="/contact"
                  className="btn-3d inline-flex items-center justify-center gap-2 border border-white/40 bg-white/10 px-7 py-4 text-[15px] font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
                >
                  Free Damage Assessment <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 2 ── Quick facts (plain text so it can be quoted) ── */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
            <FadeIn direction="up">
              <span className="overline-label">Quick Facts</span>
              <h2 className={H2}>{copy.factsTitle}</h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.08} className="card-3d mt-8 bg-[#F7F5F0] px-6 py-2 md:px-8">
              <dl>
                <Fact label="Serving office">
                  {office.label} ({office.town}) · {office.street}, {office.city} ·{" "}
                  <a href={`tel:${office.tel}`} className="font-bold text-[#173d24] hover:text-[#44781a]">
                    {office.phone}
                  </a>
                </Fact>
                <Fact label="24/7 dispatch">
                  <a href={`tel:${DISPATCH_TEL}`} className="font-bold text-[#173d24] hover:text-[#44781a]">
                    {DISPATCH_PHONE}
                  </a>
                  , answered 24 hours a day, 7 days a week
                </Fact>
                <Fact label="Services">
                  Fire &amp; smoke restoration, water damage restoration, storm damage recovery, contents
                  pack-out &amp; storage, and commercial restoration
                </Fact>
                <Fact label="Insurance">Direct insurance billing — we work with your adjuster</Fact>
                <Fact label="Licensing">Licensed &amp; bonded in WA</Fact>
                <Fact label="Ownership">Locally owned &amp; operated since 2004</Fact>
                <Fact label="Warranty">5-year warranty on workmanship</Fact>
              </dl>
            </FadeIn>
            </div>
            {/* North-office cities show the real Lacey office; there is no photo
                of the Chehalis office yet, so South cities show a job photo. */}
            <FadeIn direction="up" delay={0.12} className="lg:col-span-5">
              <figure>
                <div className="card-3d aspect-[4/3] overflow-hidden rounded-[6px] bg-[#173d24]">
                  <img
                    src={office.label === "North Office" ? "/photo/heritage-office-hero-900.webp" : "/photo/about-board-up.jpg"}
                    alt={
                      office.label === "North Office"
                        ? "Heritage Restoration's Lacey office with branded vans and a truck out front"
                        : "Heritage Restoration truck at a fire-damaged home with boarded-up openings"
                    }
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${office.label === "North Office" ? "object-[62%_70%]" : "object-center"}`}
                  />
                </div>
                <figcaption className="mt-3 text-[13px] text-[#3F4143]/80">
                  {office.label === "North Office"
                    ? `Our Lacey office, which serves ${city.name}`
                    : "A Heritage Restoration crew securing a fire-damaged home"}
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </section>

        {/* 3 ── Services ── */}
        <section className="bg-[#F7F5F0] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <FadeIn direction="up" className="max-w-[760px]">
              <span className="overline-label">What We Do</span>
              <h2 className={H2}>{copy.servicesTitle}</h2>
              <p className={`mt-4 ${PROSE} text-[16px] leading-relaxed text-[#3F4143]/80 md:text-[17px]`}>
                {copy.servicesIntro}
              </p>
            </FadeIn>
            <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {copy.services.map((s, i) => (
                <li key={s.title} className={`flex ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
                  <FadeIn delay={i * 0.06} direction="up" className="flex w-full">
                    <Link href={s.href} className="card-3d group flex w-full flex-col overflow-hidden bg-white">
                      {SERVICE_PHOTOS[s.href] && (
                        <span className="block aspect-[16/10] overflow-hidden bg-[#173d24]">
                          <img
                            src={SERVICE_PHOTOS[s.href].src}
                            alt={SERVICE_PHOTOS[s.href].alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        </span>
                      )}
                      <span className="flex flex-1 flex-col p-7">
                      <span className="grid h-11 w-11 place-items-center bg-[#8DBD42]/15 text-[#44781a] transition-colors duration-300 group-hover:bg-[#8DBD42] group-hover:text-[#173d24]">
                        {s.icon}
                      </span>
                      <h3 className="mt-5 font-serif text-[19px] font-bold leading-snug text-[#1f2a24]">{s.title}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#3F4143]/80">{s.desc}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#44781a] transition-all group-hover:gap-2.5">
                        {s.cta} <ArrowRight size={14} />
                      </span>
                      </span>
                    </Link>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 ── Local section: only real details from locations.ts ── */}
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            <FadeIn direction="up" className="lg:col-span-6">
              <span className="overline-label">{copy.localLabel}</span>
              <h2 className={H2}>{copy.localTitle}</h2>
              <p className={`mt-6 ${PROSE} text-[16px] leading-relaxed text-[#3F4143]/80 md:text-[17px]`}>
                {city.blurb}
              </p>
              <p className={`mt-4 ${PROSE} text-[16px] leading-relaxed text-[#3F4143]/80 md:text-[17px]`}>
                {copy.localLine}
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.08} className="lg:col-span-6">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#44781a]">
                {city.name} neighborhoods we serve
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {city.neighborhoods.map(n => (
                  <li
                    key={n}
                    className="inline-flex items-center gap-2 border border-[#E6E1D7] bg-[#F7F5F0] px-4 py-2 text-[14px] font-semibold text-[#2F3335]"
                  >
                    <MapPin size={13} className="text-[#44781a]" /> {n}
                  </li>
                ))}
              </ul>
              {city.zips.length > 0 && (
                <>
                  <h3 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#44781a]">
                    {city.name} ZIP codes
                  </h3>
                  <p className="mt-3 text-[16px] text-[#2F3335]">{city.zips.join(", ")}</p>
                </>
              )}
            </FadeIn>
          </div>
        </section>

        {/* Before & after — real Heritage work (not city-specific) */}
        <section className="bg-white pb-16 md:pb-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <FadeIn direction="up" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                { src: "/photo/proj-kitchen-fire-before.jpg", label: "Before", alt: "Kitchen badly burned in a house fire, before restoration" },
                { src: "/photo/proj-kitchen-fire-after.jpg", label: "After", alt: "The same kitchen fully rebuilt after Heritage Restoration's work" },
              ].map(img => (
                <figure key={img.label} className="card-3d relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#173d24]">
                  <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <figcaption className="absolute left-3 top-3 bg-[#173d24] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </FadeIn>
            <p className="mt-4 text-[14px] text-[#3F4143]/80">
              Kitchen fire restoration by Heritage Restoration: from soot and char to a finished rebuild.{" "}
              <Link href="/projects" className="font-bold text-[#44781a] hover:underline">See more projects</Link>
            </p>
          </div>
        </section>

        {/* 5 ── Process: short summary ── */}
        <section className="bg-[#F7F5F0] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <FadeIn direction="up" className="max-w-[760px]">
              <span className="overline-label">How We Work</span>
              <h2 className={H2}>{copy.processTitle}</h2>
            </FadeIn>
            <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
              {getLocalProcess(city).map((step, i) => (
                <li key={step.title}>
                  <FadeIn delay={i * 0.08} direction="up" className="h-full border-t-2 border-[#8DBD42] pt-6">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-[30px] font-bold leading-none text-[#44781a]">0{i + 1}</span>
                      <span className="text-[#44781a]">{step.icon}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-[19px] font-bold text-[#1f2a24]">{step.title}</h3>
                    <p className={`mt-2 ${PROSE} text-[15px] leading-relaxed text-[#3F4143]/80`}>{step.desc}</p>
                  </FadeIn>
                </li>
              ))}
            </ol>
            <Link
              href="/services/fire-restoration#restoration-steps"
              className="mt-10 inline-flex items-center gap-2 text-[15px] font-bold text-[#44781a] hover:underline"
            >
              See our full restoration steps <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* 6 ── FAQ (same text as the FAQPage JSON-LD) ── */}
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[880px] px-6">
            <FadeIn direction="up">
              <span className="overline-label">Common Questions</span>
              <h2 className={H2}>{copy.faqTitle}</h2>
            </FadeIn>
            <div className="mt-10 border-t border-[#E6E1D7]">
              {faqs.map(f => (
                <details key={f.question} className="group border-b border-[#E6E1D7]">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-serif text-[17px] font-bold leading-snug text-[#1f2a24] transition-colors group-hover:text-[#44781a] md:text-[19px]">
                      {f.question}
                    </h3>
                    <Plus
                      size={20}
                      className="mt-1 shrink-0 text-[#44781a] transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className={`${PROSE} pb-6 text-[16px] leading-relaxed text-[#3F4143]/80`}>{f.answer}</p>
                </details>
              ))}
            </div>
            <Link href="/resources/faq" className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-[#44781a] hover:underline">
              View all FAQs <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* 7 ── Nearby areas (hub and spoke) ── */}
        <section className="bg-[#F7F5F0] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <FadeIn direction="up" className="max-w-[760px]">
              <span className="overline-label">Nearby Areas</span>
              <h2 className={H2}>{copy.nearbyTitle}</h2>
              <p className={`mt-4 ${PROSE} text-[16px] leading-relaxed text-[#3F4143]/80`}>{copy.nearbyIntro}</p>
            </FadeIn>
            {nearbyPages.length > 0 && (
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {nearbyPages.map(n => (
                  <li key={n.slug}>
                    <Link
                      href={`/service-area/${n.slug}`}
                      className="btn-3d group flex h-full items-center justify-between gap-3 border border-[#E6E1D7] bg-white px-4 py-3.5 transition-colors hover:border-[#8DBD42]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[15.5px] font-bold text-[#1f2a24]">{n.full}</span>
                        <span className="block truncate text-[13px] text-[#3F4143]/80">{n.county}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-[#3F4143]/80 transition-colors group-hover:text-[#173d24]" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/service-areas"
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-[#44781a] hover:underline"
            >
              View all service areas <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* Shared trust badges, after the city's own content */}
        <section className="bg-white pb-4 pt-16 md:pt-20">
          <div className="mx-auto max-w-[1120px] px-6">
            <TrustBadges />
          </div>
        </section>

        {/* 8 ── CTA ── */}
        <PageCTA
          kicker={copy.cta.kicker}
          title={copy.cta.title}
          primary={{ href: `tel:${DISPATCH_TEL}`, label: `Call ${DISPATCH_PHONE}` }}
          secondary={{ href: "/contact", label: "Free Damage Assessment" }}
          image={{ src: CTA_IMAGE, alt: `Heritage Restoration crew serving ${city.full}` }}
        >
          <p>
            Call any time, day or night, and our {office.town} team will get your {city.name} property
            secured and your claim started.
            {isSouth && <> You can also reach the South office directly at {office.phone}.</>}
          </p>
        </PageCTA>
      </div>
    </Layout>
  );
}
