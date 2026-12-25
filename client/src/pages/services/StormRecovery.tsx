import type { ReactNode } from "react";
import { Phone, Plus } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import Layout from "@/components/layout/Layout";
import Container from "@/components/ui/Container";
import { BeforeAfterSlider } from "@/components/commercial/CommercialSections";
import {
  STORM_SERVICE_SCHEMA,
  buildBreadcrumbSchema,
  buildFAQSchema,
} from "@/seo";

const PAGE_TITLE =
  "Fallen Tree Damage Repair in Western Washington | Heritage Restoration";

const STEPS = [
  {
    title: "We get the tree off",
    desc: "We handle the tree removal, limbs, and debris, so you don't have to find a tree company.",
    img: "/photo/storm-debris-cleanup.jpg",
    pos: "50% 38%",
    alt: "Large tree fallen against the roof of a house",
  },
  {
    title: "We close up the house",
    desc: "We tarp the roof and board up broken windows and doors to keep the rain out.",
    img: "/photo/svc-bg-storm.jpg",
    pos: "center",
    alt: "Shingled roof broken open by a fallen tree",
  },
  {
    title: "We dry what got wet",
    desc: "If rain came in, we dry out the ceilings, walls, and floors before repairs begin.",
    img: "/photo/water2-air-movers.jpg",
    pos: "center",
    alt: "Air movers and a dehumidifier drying the inside of a building",
  },
  {
    title: "We rebuild it",
    desc: "Framing, roofing, siding, windows, drywall, and flooring, all handled through one company.",
    img: "/photo/storm-structural-rebuilding.jpg",
    pos: "center",
    alt: "House being reframed during structural reconstruction",
  },
];

/**
 * Rendered on the page AND serialised into the FAQPage JSON-LD, so the two
 * can't drift apart. Plain text only. Coverage answers are deliberately
 * general: what a policy pays for is the insurer's decision, not ours.
 */
const STORM_FAQ = [
  {
    question: "A tree fell on my house. What should I do first?",
    answer:
      "Get everyone out of the rooms under the tree and stay away from any downed power lines. If anyone is hurt or in danger, call 911. Then call us at (360) 456-1886, any time of day or night. If you can do it safely from the ground, take photos before anything is moved.",
  },
  {
    question: "Do you remove the tree, or do I need to call a tree company?",
    answer:
      "You don't need to call anyone else. We handle the tree removal along with the tarping and repairs, so you have one company to call and one point of contact.",
  },
  {
    question: "Another company already removed the tree. Can you still help?",
    answer:
      "Yes. We can take over at any point. We tarp the roof if it needs it, dry out anything that got wet, handle all of the repairs, and work with your insurance company. Keep the tree company's invoice and any photos, because they can help with your claim.",
  },
  {
    question: "Does homeowners insurance cover a tree falling on my house?",
    answer:
      "Many homeowners policies cover a house damaged by a tree that came down in a windstorm, and often some of the cost of removing it. Coverage depends on your policy and the cause, and damage from a tree that was already rotten or neglected may be excluded. We document the damage and work directly with your insurance company.",
  },
  {
    question: "What if it was my neighbor's tree?",
    answer:
      "Usually you still start with your own homeowners insurance, even if the tree came from next door. If the neighbor knew the tree was dangerous and ignored it, your insurer may look to them for the cost. Either way, you can call us first and we will protect your home.",
  },
  {
    question: "How do you advocate for me with the insurance company?",
    answer:
      "You open the claim, and we take on the legwork from there. We document the damage, write the repair estimate, meet with the adjuster, and explain what it takes to fix your home properly. If repair work is missing from the insurer's estimate, we speak up and show why it's needed. Coverage and payment decisions are between you and your insurer.",
  },
  {
    question: "Do you repair other storm damage too?",
    answer:
      "Yes. We also repair roofs, siding, and windows damaged by wind, and water damage from rain that got inside.",
  },
];

const SAFETY = [
  "Get everyone out of the rooms under the tree. Call 911 if anyone is hurt.",
  "Stay away from downed power lines, including any tangled in the tree.",
  "Take photos from the ground before anything is moved.",
  "Call us, then open your claim. We work with your insurance company from there.",
];

const CARRIERS =
  "State Farm, Allstate, USAA, Liberty Mutual, Farmers, Travelers, Safeco, Nationwide, American Family, PEMCO, Progressive, The Hartford";

/** For homeowners whose tree is already gone: we take over from there. */
function TreeAlreadyGone() {
  return (
    <div className="mt-10 sm:mt-14 bg-brand-linen border-l-4 border-[#8DBD42] p-6 md:p-9">
      <h3 className="text-[24px] md:text-[28px] leading-tight font-bold font-serif text-[#1f2a24]">
        Tree already gone? We can still take it from here.
      </h3>
      <p className="mt-3 text-[17px] leading-relaxed text-[#3F4143] max-w-3xl">
        If another company already removed the tree, that&rsquo;s fine. We still
        handle all of the repairs and work with your insurance company, starting
        from wherever things stand today.
      </p>
    </div>
  );
}

function CallButton({ children }: { children: ReactNode }) {
  return (
    <a
      href="tel:+13604561886"
      className="inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-[#8DBD42] hover:bg-[#97cf4f] text-[#173d24] px-1.5 sm:px-7 py-3 sm:py-4 text-[15px] max-[359px]:text-[13.5px] sm:text-[16px] font-bold whitespace-nowrap transition-colors"
    >
      <Phone
        size={17}
        className="stroke-[2.5] flex-shrink-0 max-[374px]:hidden"
        aria-hidden="true"
      />{" "}
      {children}
    </a>
  );
}

/** What each button does. The 1 business day matches the contact form. */
function ContactNote() {
  return (
    <>
      Tree on your house right now? Call{" "}
      <a
        href="tel:+13604561886"
        className="font-bold text-white whitespace-nowrap hover:underline"
      >
        (360) 456-1886
      </a>
      , answered 24/7. Not urgent? Fill out a short form and we&rsquo;ll get
      back to you within 1 business day.
    </>
  );
}

function InfoLink({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex items-center justify-center px-1.5 sm:px-7 py-3 sm:py-4 text-[15px] max-[359px]:text-[13.5px] sm:text-[16px] font-bold whitespace-nowrap border-2 transition-colors ${dark ? "border-white/50 text-white hover:border-white hover:bg-white/10" : "border-[#173d24]/30 text-[#173d24] hover:border-[#173d24]"}`}
    >
      Have Us Reach Out
    </Link>
  );
}

function FaqList() {
  return (
    <div className="divide-y divide-[#3F4143]/10 border-y border-[#E6E1D7]">
      {STORM_FAQ.map(f => (
        <details key={f.question} className="group">
          <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-bold text-[#1f2a24] text-[18px] leading-snug font-serif">
              {f.question}
            </h3>
            <Plus
              size={20}
              aria-hidden="true"
              className="mt-0.5 flex-shrink-0 text-[#44781a] transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="pb-6 pr-10 text-[16px] text-[#3F4143] leading-relaxed">
            {f.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

function Closing() {
  return (
    <section className="bg-[#173d24] text-white py-12 md:py-20">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-[42px] leading-tight font-bold font-serif text-white">
              Tree on your house? Call us first.
            </h2>
            <p className="mt-3 text-white/85 text-[17px] leading-relaxed">
              <ContactNote />
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex gap-3 flex-shrink-0">
            <CallButton>Call Us</CallButton>
            <InfoLink dark />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function StormRecovery() {
  return (
    <Layout>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta
          name="description"
          content="Tree on your house? We handle the tree removal, the repairs, and advocate for you with your insurance. 24/7 in Western Washington: (360) 456-1886."
        />
        <link
          rel="canonical"
          href="https://www.firewaterstorm.com/services/storm-recovery"
        />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta
          property="og:description"
          content="We handle the tree removal, protect your home, repair the damage, and advocate for you with the insurance company. One call, 24/7."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.firewaterstorm.com/services/storm-recovery"
        />
        <meta
          property="og:image"
          content="https://www.firewaterstorm.com/photo/proj-storm-before.jpg"
        />
        <script type="application/ld+json">
          {JSON.stringify(STORM_SERVICE_SCHEMA)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Home", url: "/" },
              {
                name: "Fallen Tree & Storm Damage Repair",
                url: "/services/storm-recovery",
              },
            ])
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(buildFAQSchema(STORM_FAQ))}
        </script>
      </Helmet>
      <div className="bg-white pt-[120px] sm:pt-[116px] lg:pt-[132px]">
        {/* Split hero: message left, photo right. On desktop the text box, type
            and height match the water page hero. On phones the photo takes only the height left over, so both buttons clear the pinned call bar on the first screen. */}
        <section className="grid lg:grid-cols-[min(720px,58.333%)_1fr] lg:min-h-[calc(100svh-132px)] bg-[#173d24] text-white">
          <div className="order-2 lg:order-1 relative z-10 -mt-5 sm:mt-0 flex items-center px-6 pb-10 sm:py-12 lg:py-16 lg:pl-16">
            <div className="lg:-mb-2.5">
              <span className="hidden lg:flex mb-6 text-[#8DBD42] uppercase tracking-[0.25em] text-xs font-black items-center gap-2">
                <span className="w-6 h-[2px] bg-[#8DBD42]" /> Emergency Service
              </span>
              <h1 className="text-[32px] min-[390px]:text-[35px] sm:text-[40px] md:text-[56px] lg:text-6xl leading-[1.06] lg:leading-tight text-balance font-bold font-serif text-white">
                Tree on your house? One call handles it all.
              </h1>
              <p className="mt-3 sm:mt-6 text-[16px] sm:text-[18px] leading-normal sm:leading-relaxed text-white/90 lg:text-white/85 max-w-[500px] lg:max-w-xl lg:font-light">
                We handle the tree removal, repair the damage, and advocate for
                you with the insurance company, so you don&rsquo;t have to deal
                with it alone.
              </p>
              <div className="mt-5 sm:mt-8 grid grid-cols-2 sm:flex gap-3 lg:gap-4 lg:[&_a]:text-[15px]">
                <CallButton>Call Us</CallButton>
                <InfoLink dark />
              </div>
              <p className="mt-5 sm:mt-6 text-[16px] leading-relaxed text-white/85 max-w-[500px]">
                <ContactNote />
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative overflow-hidden h-[clamp(104px,calc(100svh-466px),300px)] sm:h-[380px] lg:h-auto">
            <picture>
              <source
                media="(max-width: 1023px)"
                srcSet="/photo/tree-on-house-phone.webp"
              />
              <img
                src="/photo/proj-storm-before.jpg"
                alt="Large tree fallen across the roof of an Olympia, WA home after a storm"
                fetchPriority="high"
                className="absolute inset-0 w-full h-full object-cover object-[50%_25%] lg:object-left"
              />
            </picture>
            <div
              aria-hidden="true"
              className="sm:hidden absolute inset-x-0 bottom-0 h-14 bg-[linear-gradient(to_top,#173d24_30%,rgba(23,61,36,0)_100%)]"
            />
          </div>
        </section>

        {/* The four things we do, once */}
        <section className="py-12 md:py-24 bg-white">
          <Container>
            <div className="grid md:grid-cols-[1fr_minmax(0,456px)] gap-6 md:gap-14 items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-[42px] leading-tight font-bold font-serif text-[#1f2a24]">
                  You make one call. We take it from there.
                </h2>
                <p className="mt-4 text-[18px] leading-relaxed text-[#3F4143]">
                  No juggling a tree company, a roofer, a water damage company,
                  and a contractor. We handle all of it.
                </p>
              </div>
              <img
                src="/photo/heritage-truck-crane-home.webp"
                alt="Heritage Restoration truck and a crane parked at a two-story home"
                width={456}
                height={456}
                loading="lazy"
                className="w-full aspect-[6/5] md:aspect-square object-cover object-bottom"
              />
            </div>
            <ol className="mt-8 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 sm:gap-y-10">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 sm:block">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    style={{ objectPosition: s.pos }}
                    className="w-[104px] h-[104px] flex-shrink-0 sm:w-full sm:h-auto sm:aspect-[4/3] object-cover"
                  />
                  <div>
                    <h3 className="sm:mt-5 text-[19px] sm:text-[21px] leading-snug font-bold font-serif text-[#1f2a24]">
                      <span className="text-[#44781a]">{i + 1}.</span> {s.title}
                    </h3>
                    <p className="mt-1 sm:mt-2 text-[16px] leading-normal sm:leading-relaxed text-[#3F4143]">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <TreeAlreadyGone />
          </Container>
        </section>
        {/* Insurance */}
        <section className="py-12 md:py-24 bg-brand-linen">
          <Container>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
              <div>
                <h2 className="text-3xl md:text-[42px] leading-tight font-bold font-serif text-[#1f2a24]">
                  We&rsquo;re your advocate with the insurance company
                </h2>
                <p className="mt-5 text-[18px] leading-relaxed text-[#3F4143]">
                  You know your home. We know what it takes to repair it. We
                  deal with the insurer directly about the damage and the
                  repairs, and we speak up for what it takes to fix your home
                  right.
                </p>
              </div>
              <div>
                <dl className="divide-y divide-[#173d24]/15 border-y border-[#173d24]/15">
                  {[
                    [
                      "We document the damage",
                      "Photos, 3D scans, and notes, inside and out, so nothing gets missed.",
                    ],
                    [
                      "We write the estimate",
                      "Line by line in Xactimate, software many insurers use.",
                    ],
                    [
                      "We stand up for the right repairs",
                      "We meet with the adjuster, and if needed work is left out, we show them why it belongs.",
                    ],
                  ].map(([t, d]) => (
                    <div key={t} className="py-5">
                      <dt className="text-[19px] font-bold font-serif text-[#1f2a24]">
                        {t}
                      </dt>
                      <dd className="mt-1 text-[16px] text-[#3F4143]">{d}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[14px] leading-relaxed text-[#3F4143]/85">
                  We work with {CARRIERS}, and other carriers.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Proof */}
        <section className="py-12 md:py-24 bg-white">
          <Container>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-8">
                <BeforeAfterSlider
                  before="/photo/proj-storm-before.jpg"
                  after="/photo/proj-storm-after.jpg"
                  alt="Olympia, WA home hit by a fallen tree in a storm"
                />
              </div>
              <div className="lg:col-span-4">
                <h2 className="text-3xl md:text-[36px] leading-tight font-bold font-serif text-[#1f2a24]">
                  This Olympia home had a tree through the roof
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#3F4143]">
                  We tarped the roof, repaired the structure, and rebuilt the
                  ceilings. Drag the slider to see it before and after.
                </p>
                <p className="mt-5 text-[17px] font-semibold text-[#1f2a24]">
                  Our reconstruction work carries a 5-year workmanship warranty.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Safety + FAQ together */}
        <section className="py-12 md:py-24 bg-brand-linen">
          <Container>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 bg-white p-6 md:p-9">
                <h2 className="text-[28px] leading-tight font-bold font-serif text-[#1f2a24]">
                  If it just happened
                </h2>
                <ol className="mt-6 space-y-5">
                  {SAFETY.map((t, i) => (
                    <li
                      key={t}
                      className="flex gap-4 text-[16px] leading-relaxed text-[#3F4143]"
                    >
                      <span className="font-serif font-bold text-[20px] leading-tight text-[#44781a] w-5 flex-shrink-0">
                        {i + 1}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="lg:col-span-7">
                <h2 className="text-[28px] md:text-[36px] leading-tight font-bold font-serif text-[#1f2a24] mb-6">
                  Common questions
                </h2>
                <FaqList />
              </div>
            </div>
          </Container>
        </section>
        <Closing />
      </div>
    </Layout>
  );
}
