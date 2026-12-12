import { type FormEvent, useState } from "react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { MapPin, Phone, ArrowRight, ArrowUpRight } from "lucide-react";
import PageCTA from "@/components/PageCTA";
import Layout from "@/components/layout/Layout";
import { LOCATIONS, NORTH_OFFICE, SOUTH_OFFICE } from "@/data/locations";
import { BASE_URL, buildBreadcrumbSchema } from "@/seo";
import TrustBadges from "@/components/TrustBadges";
import FadeIn from "@/components/ui/FadeIn";
import ServiceAreaMap from "@/components/ServiceAreaMap";

const HERO_IMAGE = "/photo/hero-new.jpg";

export default function ServiceAreas() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [coverageQuery, setCoverageQuery] = useState("");
  const [coverageSearch, setCoverageSearch] = useState("");
  const [selectedCitySlug, setSelectedCitySlug] = useState<string | null>(null);

  const canonical = `${BASE_URL}/service-areas`;
  const pageTitle =
    "Service Areas in Western Washington | Heritage Restoration";
  const metaDescription =
    `Fire, water & storm damage restoration in ${LOCATIONS.length} cities along the I-5 corridor, from Chehalis to Tacoma. Offices in Lacey and Chehalis. 24/7 emergency response, IICRC certified.`;

  const serviceLocations = LOCATIONS;
  const north = serviceLocations.filter(l => l.office === "North");
  const south = serviceLocations.filter(l => l.office === "South");

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Heritage Restoration Service Areas",
    itemListElement: serviceLocations.map((l, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: l.full,
      url: `${BASE_URL}/service-area/${l.slug}`,
    })),
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Service Areas", url: "/service-areas" },
  ]);

  const normalizedCoverageSearch = coverageSearch.trim().toLowerCase();
  const coverageMatch = normalizedCoverageSearch
    ? serviceLocations.find(location => {
        const searchable = [
          location.name,
          location.full,
          location.slug.replace(/-/g, " "),
          location.county,
          ...location.zips,
          ...location.nearby,
          ...location.neighborhoods,
        ]
          .join(" ")
          .toLowerCase();

        return searchable.includes(normalizedCoverageSearch);
      }) || null
    : null;

  const selectedCityData = serviceLocations.find(l => l.slug === selectedCitySlug);
  const activeCityData =
    serviceLocations.find(l => l.slug === hoveredCity) || selectedCityData || coverageMatch;

  const handleCoverageCheck = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextSearch = coverageQuery.trim();
    setCoverageSearch(nextSearch);

    const normalized = nextSearch.toLowerCase();
    const match =
      serviceLocations.find(location => {
        const searchable = [
          location.name,
          location.full,
          location.slug.replace(/-/g, " "),
          location.county,
          ...location.zips,
          ...location.nearby,
          ...location.neighborhoods,
        ]
          .join(" ")
          .toLowerCase();

        return searchable.includes(normalized);
      }) || null;

    setSelectedCitySlug(match?.slug || null);
    setHoveredCity(null);
  };

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${BASE_URL}/photo/og-default.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify(itemListSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumb)}
        </script>
      </Helmet>

      <div className="bg-white pt-[120px] sm:pt-[116px] lg:pt-[132px]">
        {/* Hero */}
        <section className="relative overflow-hidden text-white min-h-[420px] md:min-h-[500px] lg:min-h-[calc(100svh-232px)]">
          <img
            src={HERO_IMAGE}
            alt="Heritage Restoration crew at work in Western Washington"
            fetchPriority="high"
            decoding="async"
            className="hero-photo absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="hero-shade absolute inset-0" />
          <div className="relative z-10 mx-auto flex min-h-[420px] w-full max-w-[1200px] items-center px-6 py-12 md:min-h-[500px] md:py-16 lg:min-h-[calc(100svh-232px)]">
            <FadeIn direction="up" className="max-w-[720px]">
              <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/80">
                <ol className="flex flex-wrap items-center gap-x-2">
                  <li><Link href="/" className="text-[#a9d468] hover:underline">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">Service Areas</li>
                </ol>
              </nav>
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-[#a9d468]">
                <span className="h-px w-8 bg-[#8DBD42]" />
                Western Washington · 24/7
              </p>
              <h1 className="mt-5 font-serif text-[36px] font-bold leading-[1.08] sm:text-[46px] lg:text-[60px]">
                Areas We Serve
              </h1>
              <p className="mt-6 max-w-[70ch] text-[16px] leading-relaxed text-white/90 md:text-[18px]">
                Heritage Restoration provides 24/7 fire, water and storm damage restoration in{" "}
                {serviceLocations.length} cities across Thurston, Pierce, Mason and Lewis counties, from
                Chehalis to Tacoma. Two local offices, in Lacey and Chehalis, dispatch our crews.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="tel:+13604561886"
                  className="btn-3d inline-flex items-center justify-center gap-2.5 bg-[#8DBD42] px-7 py-4 text-[15px] font-bold text-[#173d24] transition-colors hover:bg-[#97cf4f]"
                >
                  <Phone size={17} /> Call 24/7: (360) 456-1886
                </a>
                <a
                  href="#coverage-check"
                  className="btn-3d inline-flex items-center justify-center gap-2 border border-white/40 bg-white/10 px-7 py-4 text-[15px] font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
                >
                  Check Your City <ArrowRight size={16} />
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Trust badges */}
        <section className="bg-white pb-4 pt-12 md:pt-16">
          <div className="mx-auto max-w-[1120px] px-6">
            <TrustBadges />
          </div>
        </section>

        {/* Intro */}
        <section className="bg-white pt-16 md:pt-24 pb-4">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16 lg:items-end">
              <div className="lg:col-span-7">
                <span className="overline-label">Coverage Area</span>
                <h2 className="mt-4 font-serif text-[32px] font-bold leading-[1.08] text-[#1f2a24] md:text-[46px]">
                  Serving the I-5 Corridor &amp; Western Washington
                </h2>
              </div>
              <div className="max-w-[70ch] space-y-3 text-[16px] leading-relaxed text-[#3F4143]/80 md:text-[17px] lg:col-span-5">
                <p>
                  Our <strong className="font-semibold text-[#2F3335]">North office in Lacey</strong> covers
                  Thurston, Pierce and Mason counties: (360) 456-1886.
                </p>
                <p>
                  Our <strong className="font-semibold text-[#2F3335]">South office in Chehalis</strong> covers
                  Lewis County: (360) 345-1015.
                </p>
                <p>Both dispatch certified crews 24 hours a day, 7 days a week, 365 days a year.</p>
              </div>
            </div>
            {/* Real Heritage photos: the Lacey office and our work */}
            <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { src: "/photo/heritage-office-hero-900.webp", alt: "Heritage Restoration's Lacey office with branded vans and a truck out front", caption: "Our North office in Lacey", pos: "object-[62%_70%]" },
                { src: "/photo/card-storm.jpg", alt: "Tree fallen on the roof of a home after a storm", caption: "Storm damage recovery", pos: "object-center" },
                { src: "/photo/about-rebuild.jpg", alt: "Kitchen rebuilt by Heritage Restoration after damage", caption: "Finished rebuild", pos: "object-center" },
              ].map(p => (
                <li key={p.src}>
                  <figure>
                    <div className="card-3d aspect-[4/3] overflow-hidden rounded-[6px] bg-[#173d24]">
                      <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${p.pos}`} />
                    </div>
                    <figcaption className="mt-3 text-[13px] font-semibold text-[#3F4143]/80">{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cities + map */}
        <section data-no-flow className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F5F0_18%,#F7F5F0_100%)] py-12 md:py-16">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Map: first on phones, pinned on the right on desktop */}
              <div className="lg:order-2 lg:col-span-6">
                <div className="lg:sticky lg:top-[150px]">
                  <div className="card-3d overflow-hidden bg-white">
                    <div className="h-[380px] sm:h-[460px] lg:h-[min(640px,calc(100svh-290px))] lg:min-h-[440px]">
                      <ServiceAreaMap
                        cities={serviceLocations}
                        activeSlug={activeCityData?.slug ?? null}
                        offices={["lacey-wa", "chehalis-wa"]}
                      />
                    </div>
                    <div className="flex min-h-[92px] items-center justify-between gap-4 border-t border-[#E6E1D7] px-5 py-4 md:px-6">
                      {activeCityData ? (
                        <>
                          <div className="min-w-0">
                            <p className="font-serif text-[20px] font-bold leading-tight text-[#1f2a24]">
                              {activeCityData.full}
                            </p>
                            <p className="mt-1 text-[14px] text-[#3F4143]/75">
                              {activeCityData.county}, covered by our {activeCityData.office === "North" ? "Lacey HQ" : "Chehalis Branch"}
                            </p>
                          </div>
                          <Link
                            href={`/service-area/${activeCityData.slug}`}
                            className="btn-3d inline-flex shrink-0 items-center gap-2 bg-[#173d24] px-4 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#8DBD42] hover:text-[#173d24]"
                          >
                            View area <ArrowRight size={15} />
                          </Link>
                        </>
                      ) : (
                        <p className="flex items-center gap-2.5 text-[15px] text-[#3F4143]/75">
                          <MapPin size={17} className="shrink-0 text-[#44781a]" />
                          <span>
                            <span className="hidden lg:inline">Hover</span>
                            <span className="lg:hidden">Search</span> a city to drop a pin on the map.
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Search + city lists */}
              <div className="lg:order-1 lg:col-span-6">
                <form onSubmit={handleCoverageCheck} className="card-3d bg-white p-5 md:p-6">
                  <label htmlFor="coverage-check" className="block font-serif text-[20px] font-bold text-[#1f2a24]">
                    Check Your Service Area
                  </label>
                  <div className="mt-4 flex gap-2">
                    <input
                      id="coverage-check"
                      value={coverageQuery}
                      onChange={event => setCoverageQuery(event.target.value)}
                      placeholder="Enter city or ZIP"
                      className="min-w-0 flex-1 scroll-mt-[260px] border border-[#E6E1D7] bg-[#FAF9F6] px-3.5 py-3 text-[15px] text-[#1f2a24] outline-none transition-colors placeholder:text-[#3F4143]/45 focus:border-[#8DBD42]"
                    />
                    <button
                      type="submit"
                      className="btn-3d bg-[#8DBD42] px-5 py-3 text-[15px] font-bold text-[#173d24] transition-colors hover:bg-[#97cf4f]"
                    >
                      Check
                    </button>
                  </div>

                  {coverageSearch && (
                    <div
                      className={`mt-4 px-4 py-3.5 text-[15px] ${
                        coverageMatch ? "bg-[#EEF3E6] text-[#173d24]" : "bg-[#F7F5F0] text-[#3F4143]"
                      }`}
                    >
                      {coverageMatch ? (
                        <>
                          <p className="font-bold">Yes, we serve {coverageMatch.name}.</p>
                          <p className="mt-1 text-[#3F4143]/80">
                            Covered by our {coverageMatch.office === "North" ? "Lacey HQ" : "Chehalis Branch"}. 24/7 dispatch is available.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <a
                              href="tel:+13604561886"
                              className="btn-3d inline-flex items-center gap-1.5 bg-[#173d24] px-3.5 py-2 text-[14px] font-bold text-white"
                            >
                              <Phone size={14} /> Call Dispatch
                            </a>
                            <Link
                              href={`/service-area/${coverageMatch.slug}`}
                              className="btn-3d inline-flex items-center gap-1.5 border border-[#173d24]/30 bg-white px-3.5 py-2 text-[14px] font-bold text-[#173d24] hover:border-[#173d24]"
                            >
                              View Area <ArrowRight size={13} />
                            </Link>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="font-bold">We may still be able to help.</p>
                          <p className="mt-1 text-[#3F4143]/80">
                            This city or ZIP is not in our listed areas. Call us and we will confirm dispatch availability.
                          </p>
                        </>
                      )}
                    </div>
                  )}
                </form>

                {[
                  {
                    key: "north",
                    hub: "North Office Dispatch Hub",
                    title: "Thurston, Pierce & Mason",
                    note: "Lacey headquarters covers the northern service loop.",
                    office: NORTH_OFFICE,
                    officeName: "Lacey HQ",
                    tel: "tel:+13604561886",
                    callLabel: "Contact Lacey Office",
                    list: north,
                  },
                  {
                    key: "south",
                    hub: "South Office Dispatch Hub",
                    title: "Lewis County Region",
                    note: "Chehalis facility covers the southern service loop.",
                    office: SOUTH_OFFICE,
                    officeName: "Chehalis Branch",
                    tel: "tel:+13603451015",
                    callLabel: "Contact Chehalis Office",
                    list: south,
                  },
                ].map(group => (
                  <div key={group.key} className="mt-12">
                    <p className="text-[15px] font-semibold text-[#44781a]">{group.hub}</p>
                    <h2 className="mt-2 font-serif text-[26px] font-bold leading-tight text-[#1f2a24] md:text-[30px]">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-[15px] text-[#3F4143]/75">{group.note}</p>

                    <div className="mt-5 flex flex-col gap-4 bg-[#173d24] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-[13px] font-semibold text-[#a9d468]">{group.officeName}</p>
                        <p className="mt-0.5 text-[16px] font-bold">{group.office.street}</p>
                        <p className="text-[14px] text-white/75">{group.office.city}</p>
                      </div>
                      <a
                        href={group.tel}
                        className="btn-3d inline-flex shrink-0 items-center justify-center gap-2 bg-[#8DBD42] px-4 py-2.5 text-[14px] font-bold text-[#173d24] transition-colors hover:bg-[#97cf4f]"
                      >
                        <Phone size={14} /> {group.callLabel}
                      </a>
                    </div>

                    {Array.from(new Set(group.list.map(c => c.county))).map(county => (
                    <div key={county} className="mt-6">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#44781a]">
                      {county} · {group.list.filter(c => c.county === county).length === 1 ? "1 city" : `${group.list.filter(c => c.county === county).length} cities`}
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-px bg-[#E6E1D7] sm:grid-cols-2">
                      {group.list.filter(c => c.county === county).map(city => {
                        const on = activeCityData?.slug === city.slug;
                        return (
                          <li key={city.slug}>
                            <Link
                              href={`/service-area/${city.slug}`}
                              onMouseEnter={() => setHoveredCity(city.slug)}
                              onFocus={() => setHoveredCity(city.slug)}
                              aria-current={on ? "true" : undefined}
                              className={`group flex h-full items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-200 ${
                                on ? "bg-[#EEF3E6]" : "bg-white hover:bg-[#FAF9F6]"
                              }`}
                            >
                              <span className="min-w-0">
                                <span className={`block truncate text-[15.5px] font-bold ${on ? "text-[#173d24]" : "text-[#1f2a24]"}`}>
                                  {city.name}
                                </span>
                                <span className="block truncate text-[13px] text-[#3F4143]/80">{city.county}</span>
                              </span>
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center transition-colors duration-200 ${
                                  on ? "bg-[#173d24] text-[#8DBD42]" : "text-[#3F4143]/40 group-hover:text-[#173d24]"
                                }`}
                              >
                                {on ? <MapPin size={15} /> : <ArrowUpRight size={15} />}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          kicker="Don't see your city?"
          title="We Likely Cover It."
          primary={{ href: "tel:+13604561886", label: "Call (360) 456-1886" }}
          secondary={{ href: "/contact", label: "Free Assessment" }}
          image={{ src: "/photo/hero-new.jpg", alt: "Heritage Restoration crew in Western Washington" }}
        >
          <p>
            If you're anywhere along the I-5 corridor in Western Washington,
            call us — our crews travel throughout the region for emergency restoration.
          </p>
        </PageCTA>
      </div>
    </Layout>
  );
}
