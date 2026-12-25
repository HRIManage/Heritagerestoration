import {
  Wind,
  Hammer,
  Shield,
  TreePine,
  Phone,
  Camera,
  FileText,
  Users,
  Award,
  MapPin,
  ShieldCheck,
  HardHat,
  ClipboardList,
  ArrowRight,
  Plus,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Link } from "wouter";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { BeforeAfterSlider } from "@/components/commercial/CommercialSections";
import {
  STORM_SERVICE_SCHEMA,
  buildBreadcrumbSchema,
  buildFAQSchema,
} from "@/seo";

const PAGE_TITLE =
  "Storm Damage Restoration in Western Washington | Heritage Restoration";

const SERVICES = [
  {
    icon: <Wind size={32} />,
    title: "Emergency Roof Tarping",
    desc: "When wind or a fallen limb opens up your roof, we cover the damaged area with heavy-duty tarps to keep rain out and protect the rooms below.",
    img: "/photo/svc-bg-storm.jpg",
    alt: "Shingled roof broken open by a fallen tree",
  },
  {
    icon: <TreePine size={32} />,
    title: "Fallen Tree & Debris Removal",
    desc: "We clear fallen trees, limbs, broken building materials, and windblown debris from the structure and the area around it so repairs can begin safely.",
    img: "/photo/storm-debris-cleanup.jpg",
    alt: "Large tree fallen against the roof of a house",
  },
  {
    icon: <Shield size={32} />,
    title: "Window & Door Board-Ups",
    desc: "We board up broken windows, doors, and garage entries to keep weather and intruders out until permanent repairs are made.",
    img: "/photo/who-we-are.jpg",
    alt: "Heritage Restoration van outside a building with boarded-up openings",
  },
  {
    icon: <Hammer size={32} />,
    title: "Structural Reconstruction",
    desc: "Our construction team rebuilds what the storm damaged, including framing, roofing, siding, windows, and interior finishes, to current building codes.",
    img: "/photo/storm-structural-rebuilding.jpg",
    alt: "House being reframed during structural reconstruction",
  },
];

/**
 * Rendered on the page AND serialised into the FAQPage JSON-LD, so the two
 * can't drift apart. Plain text only. The insurance answers follow the
 * Washington State Office of the Insurance Commissioner's homeowner guidance.
 */
const STORM_FAQ = [
  {
    question: "What should I do first after a storm damages my home?",
    answer:
      "Make sure everyone is safe, and stay away from downed power lines, sagging ceilings, and rooms under a fallen tree. If there is immediate danger, call 911. When it is safe, take photos and video of the damage, then call us at (360) 456-1886 so we can help protect the property from further damage.",
  },
  {
    question: "Does homeowners insurance cover storm damage?",
    answer:
      "It depends on your policy and on what caused the damage. Many homeowners policies cover wind damage, but flooding generally requires a separate flood policy. Your insurance agent can confirm your coverage and deductible. We document the damage and share our estimate with your adjuster.",
  },
  {
    question: "Should I wait for the adjuster before having my roof tarped?",
    answer:
      "Usually not. Insurers generally expect you to take reasonable steps to prevent further damage, such as covering a damaged roof or a broken window. Take photos first and keep your receipts. Hold off on permanent repairs until your insurer has had the chance to inspect the damage.",
  },
  {
    question: "Can you repair the damage as well as secure the property?",
    answer:
      "Yes. We handle the emergency tarping and board-ups, the cleanup, and the full reconstruction, so you work with one contractor from the first call to the final walkthrough.",
  },
  {
    question: "What if rain got inside after the roof was damaged?",
    answer:
      "Tell us when you call. Our water damage team can remove the water, find hidden moisture, and dry the structure before repairs begin.",
  },
];

export default function StormRecovery() {
  return (
    <Layout>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta
          name="description"
          content="24/7 storm damage restoration in Western Washington. Emergency roof tarping, board-ups, fallen tree removal, and complete rebuilds. Call (360) 456-1886."
        />
        <link
          rel="canonical"
          href="https://www.firewaterstorm.com/services/storm-recovery"
        />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta
          property="og:description"
          content="Emergency roof tarping, board-ups, fallen tree removal, and full reconstruction after Pacific Northwest storms. Available 24/7."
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
                name: "Storm Damage Restoration",
                url: "/services/storm-recovery",
              },
            ])
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(buildFAQSchema(STORM_FAQ))}
        </script>
      </Helmet>

      <div className="min-h-screen bg-brand-linen pt-[120px] sm:pt-[116px] lg:pt-[132px]">
        {/* Hero Section */}
        <section className="relative text-white overflow-hidden border-b border-[#8DBD42]/20 min-h-[380px] md:min-h-[480px] lg:min-h-[calc(100svh-132px)]">
          <img
            src="/photo/storm-hero.webp"
            alt="Large tree fallen across the roof of an Olympia, WA home after a storm"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center hero-photo"
          />
          <div className="absolute inset-0 hero-shade" />

          <div className="relative z-10 grid lg:grid-cols-12 min-h-[380px] md:min-h-[480px] lg:min-h-[calc(100svh-132px)]">
            <div className="lg:col-span-7 flex flex-col justify-center px-6 py-10 md:py-16 max-w-[720px] mx-auto lg:mx-0 lg:pl-16">
              <FadeIn className="space-y-6" direction="up">
                <span className="text-[#8DBD42] uppercase tracking-[0.25em] text-xs font-black flex items-center gap-2">
                  <span className="w-6 h-[2px] bg-[#8DBD42]" /> Emergency
                  Service
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-serif">
                  24/7 Emergency Storm Damage Restoration
                </h1>
                <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-sans font-light">
                  Emergency roof tarping, board-ups, fallen tree removal, and
                  complete property reconstruction. Serving homeowners and
                  businesses throughout Western Washington since 2004.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="tel:+13604561886"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#8DBD42] hover:bg-[#97cf4f] text-[#173d24] px-7 py-4 text-[15px] font-bold transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)] active:translate-y-0 w-full sm:w-auto"
                  >
                    <Phone
                      size={18}
                      className="stroke-[2.5]"
                      aria-hidden="true"
                    />{" "}
                    Call for Emergency Service
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:border-white text-white px-7 py-4 text-[15px] font-bold transition-all duration-300 hover:bg-white/10 hover:-translate-y-[2px] active:translate-y-0 w-full sm:w-auto"
                  >
                    Request Service
                  </Link>
                </div>
                <a
                  href="tel:+13604561886"
                  className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-white/90 hover:text-white transition-colors pt-1"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/70 font-bold">
                    <Phone
                      size={16}
                      className="text-[#8DBD42]"
                      aria-hidden="true"
                    />{" "}
                    24/7 Dispatch
                  </span>
                  <span className="text-xl md:text-2xl font-bold tracking-tight font-sans">
                    (360) 456-1886
                  </span>
                </a>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Specialized Services — 6:6 Alternating Checkerboard Layout */}
        <Section bg="none">
          <Container>
            <FadeIn
              className="mb-20 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] font-serif">
                Our Storm Damage Services
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                From wind-torn roofs to trees through the ceiling, our crews
                secure the property, clear the debris, and complete the repairs
                for homes and businesses in{" "}
                <Link
                  href="/service-area/olympia-wa"
                  className="text-[#44781a] font-medium underline underline-offset-2 hover:text-[#8DBD42] transition-colors"
                >
                  Olympia
                </Link>
                ,{" "}
                <Link
                  href="/service-area/lacey-wa"
                  className="text-[#44781a] font-medium underline underline-offset-2 hover:text-[#8DBD42] transition-colors"
                >
                  Lacey
                </Link>
                ,{" "}
                <Link
                  href="/service-area/tacoma-wa"
                  className="text-[#44781a] font-medium underline underline-offset-2 hover:text-[#8DBD42] transition-colors"
                >
                  Tacoma
                </Link>
                ,{" "}
                <Link
                  href="/service-area/chehalis-wa"
                  className="text-[#44781a] font-medium underline underline-offset-2 hover:text-[#8DBD42] transition-colors"
                >
                  Chehalis
                </Link>
                , and communities across Western Washington.
              </p>
            </FadeIn>

            <div className="space-y-12 max-w-5xl mx-auto">
              {SERVICES.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <FadeIn
                    key={idx}
                    delay={idx * 0.08}
                    className="bg-white border border-[#E6E1D7] shadow-[0_4px_20px_rgba(23,61,36,0.015)] hover:shadow-[0_16px_35px_rgba(23,61,36,0.05)] transition-all duration-300 grid md:grid-cols-12 gap-0 items-stretch rounded-none overflow-hidden"
                    direction="up"
                  >
                    {/* Image Column - Alternates Left / Right */}
                    <div
                      className={`md:col-span-6 relative min-h-[220px] md:min-h-auto overflow-hidden ${!isEven ? "md:order-1" : "md:order-2"}`}
                    >
                      <img
                        src={item.img}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                      />
                    </div>

                    {/* Text Column */}
                    <div
                      className={`md:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-4 ${isEven ? "md:order-1" : "md:order-2"}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-[#8DBD42]">{item.icon}</div>
                        <h3 className="font-bold text-[#3F4143] text-xl md:text-2xl font-serif">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[#3F4143]/80 text-sm leading-relaxed font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* What to do first — safety steps before help arrives */}
        <Section bg="white" className="border-t border-gray-100">
          <Container>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <FadeIn className="lg:col-span-5" direction="up">
                <span className="overline-label">Right After the Storm</span>
                <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                  What to Do Before We Arrive
                </h2>
                <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                  Your safety comes first. Leave the roof, the tree, and
                  anything touching a power line to the professionals.
                </p>
              </FadeIn>
              <FadeIn className="lg:col-span-7" direction="up" delay={0.1}>
                <ol className="divide-y divide-[#3F4143]/10 border-y border-[#E6E1D7]">
                  {[
                    {
                      title: "Get everyone to a safe area",
                      desc: "Leave rooms with a sagging ceiling or a tree resting above them. Call 911 if anyone is hurt or in danger.",
                    },
                    {
                      title: "Stay away from downed power lines",
                      desc: "Treat every line as live, including any tangled in a fallen tree. Report it to your utility and keep others back.",
                    },
                    {
                      title: "Photograph the damage",
                      desc: "Take wide shots and close-ups, inside and out, if you can do it safely from the ground.",
                    },
                    {
                      title: "Call us, then your insurance company",
                      desc: "We can tarp and board up the property while your claim gets started. Keep receipts for anything you buy to protect your home.",
                    },
                  ].map((item, idx) => (
                    <li key={item.title} className="flex gap-5 py-6">
                      <span className="text-2xl font-bold text-[#44781a] font-serif leading-none w-8 flex-shrink-0 pt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-[#3F4143] text-lg font-serif">
                          {item.title}
                        </h3>
                        <p className="text-[#3F4143]/90 text-sm md:text-base leading-relaxed font-sans mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </FadeIn>
            </div>
          </Container>
        </Section>

        {/* Full-Service Restoration — content + project photography */}
        <Section bg="charcoal">
          <Container>
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <FadeIn direction="up">
                  <span className="text-[#8DBD42] uppercase tracking-[0.25em] text-xs font-black">
                    Full-Service Restoration
                  </span>
                  <h2 className="text-3xl md:text-4.5xl font-bold text-white mt-3 font-serif">
                    From Storm Damage to Complete Restoration
                  </h2>
                </FadeIn>
                <FadeIn
                  delay={0.1}
                  direction="up"
                  className="space-y-4 text-white/80 font-sans font-light"
                >
                  <p className="text-base md:text-lg leading-relaxed">
                    A tarp is only the beginning. Heritage Restoration handles
                    every stage of the recovery process, from emergency tarping
                    and board-ups to complete reconstruction.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed">
                    Our team manages the repairs needed to restore your
                    property, including framing, roofing, siding, windows,
                    drywall, and flooring. By working with one contractor
                    throughout the process, you avoid the inconvenience of
                    coordinating multiple companies.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2} direction="up">
                  <ul className="space-y-3 font-sans text-sm md:text-base text-white/90">
                    {[
                      "Emergency roof tarping and board-ups",
                      "Fallen tree and debris removal",
                      "Drying and water damage repair when rain gets in",
                      "Complete structural and interior reconstruction",
                      "Insurance coordination and dedicated project management",
                    ].map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-none bg-[#8DBD42] mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </div>
              <div className="lg:col-span-6">
                <FadeIn
                  direction="up"
                  className="overflow-hidden rounded-none border border-white/10"
                >
                  <img
                    src="/photo/about-rebuild.jpg"
                    alt="Finished kitchen with wood cabinetry and a large island after reconstruction"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </FadeIn>
              </div>
            </div>
          </Container>
        </Section>

        {/* Insurance Restoration */}
        <Section bg="white" className="border-t border-gray-100">
          <Container>
            <FadeIn
              className="mb-14 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <span className="overline-label">Insurance Restoration</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                We Work With Your Insurance Company
              </h2>
              <p className="text-[#3F4143]/80 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                Heritage Restoration works with insurance companies to simplify
                the restoration process. From documenting your loss to
                coordinating repairs, our experienced team helps you navigate
                your claim from start to finish.
              </p>
            </FadeIn>

            <FadeIn direction="up">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {[
                  "State Farm",
                  "Allstate",
                  "USAA",
                  "Liberty Mutual",
                  "Farmers Insurance",
                  "Travelers",
                  "Safeco",
                  "Nationwide",
                  "American Family",
                  "PEMCO",
                  "Progressive",
                  "The Hartford",
                ].map(name => (
                  <div
                    key={name}
                    className="flex items-center justify-center text-center min-h-[84px] px-4 border border-[#E6E1D7] bg-white text-[#3F4143] font-semibold font-sans text-sm md:text-base hover:border-[#8DBD42] transition-colors"
                  >
                    {name}
                  </div>
                ))}
              </div>
              <p className="text-center text-[#3F4143]/70 text-sm md:text-base mt-6 font-sans">
                Don&rsquo;t see your insurance company? We can work with other
                insurance carriers as well.
              </p>
            </FadeIn>

            <div className="grid gap-10 md:grid-cols-3 max-w-5xl mx-auto mt-16">
              {[
                {
                  icon: <Camera size={22} />,
                  title: "Damage Documentation",
                  desc: "Detailed photographs, 3D scans, and documentation of affected areas.",
                },
                {
                  icon: <FileText size={22} />,
                  title: "Detailed Repair Estimates",
                  desc: "Professional restoration estimates prepared using Xactimate.",
                },
                {
                  icon: <Users size={22} />,
                  title: "Adjuster Coordination",
                  desc: "Direct communication with your insurance adjuster throughout the restoration process.",
                },
              ].map((item, idx) => (
                <FadeIn
                  key={item.title}
                  delay={idx * 0.05}
                  direction="up"
                  className="text-center md:text-left"
                >
                  <div className="w-12 h-12 rounded-none bg-[#8DBD42]/10 text-[#44781a] flex items-center justify-center mb-4 mx-auto md:mx-0">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-[#3F4143] text-lg mb-2 font-serif">
                    {item.title}
                  </h3>
                  <p className="text-[#3F4143]/80 text-sm leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </FadeIn>
              ))}
            </div>
          </Container>
        </Section>

        {/* Process Section — numbered timeline */}
        <Section bg="none" className="border-t border-gray-100">
          <Container>
            <FadeIn
              className="mb-16 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <span className="overline-label">What to Expect</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Our Storm Damage Restoration Process
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                From your first phone call to the final walkthrough, our team
                guides you through every step of the restoration process.
              </p>
            </FadeIn>

            <FadeIn direction="up" className="relative max-w-6xl mx-auto">
              {/* horizontal track behind the markers (desktop only) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-[21px] left-[10%] right-[10%] h-[2px] bg-[#8DBD42]/25"
              />
              <ol className="grid gap-y-10 lg:grid-cols-5 lg:gap-x-6">
                {[
                  {
                    num: "01",
                    title: "Emergency Response",
                    desc: "We respond to your call, assess the damage, and determine the immediate steps needed to protect your property.",
                  },
                  {
                    num: "02",
                    title: "Tarping & Board-Ups",
                    desc: "We cover damaged roofing and board up broken windows and doors to keep the weather out.",
                  },
                  {
                    num: "03",
                    title: "Tree & Debris Removal",
                    desc: "We clear fallen trees, limbs, and damaged building materials so repairs can begin safely.",
                  },
                  {
                    num: "04",
                    title: "Insurance & Repair Planning",
                    desc: "We document the damage, prepare repair estimates, and coordinate with your insurance adjuster.",
                  },
                  {
                    num: "05",
                    title: "Complete Reconstruction",
                    desc: "Our construction team completes the necessary repairs to restore your property to its pre-loss condition.",
                  },
                ].map((item, idx, arr) => (
                  <li
                    key={item.num}
                    className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                  >
                    {/* vertical connector to next step (mobile only) */}
                    {idx < arr.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="lg:hidden absolute left-[21px] top-12 -bottom-10 w-[2px] bg-[#8DBD42]/25"
                      />
                    )}
                    <span className="relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#8DBD42] text-white font-bold text-sm font-serif">
                      {item.num}
                    </span>
                    <div className="lg:mt-5 lg:px-2">
                      <h3 className="font-bold text-[#3F4143] text-base md:text-lg font-serif">
                        {item.title}
                      </h3>
                      <p className="text-[#3F4143] text-sm leading-relaxed font-sans mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </FadeIn>
          </Container>
        </Section>

        {/* The Heritage Difference */}
        <Section bg="white" className="border-t border-gray-100">
          <Container>
            <FadeIn
              className="mb-16 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <span className="overline-label">The Heritage Difference</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Restoring Properties Since 2004
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                Locally owned and operated, Heritage Restoration has spent over
                two decades helping Western Washington homeowners and businesses
                recover from property damage. We take pride in our work, our
                reputation, and the communities we serve.
              </p>
            </FadeIn>

            <FadeIn direction="up">
              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                {[
                  {
                    icon: <Award size={28} strokeWidth={1.75} />,
                    title: "20+ Years of Experience",
                    desc: "Serving Western Washington since 2004.",
                  },
                  {
                    icon: <MapPin size={28} strokeWidth={1.75} />,
                    title: "Locally Owned & Operated",
                    desc: "Physical office locations in Lacey and Chehalis.",
                  },
                  {
                    icon: <ShieldCheck size={28} strokeWidth={1.75} />,
                    title: "5-Year Workmanship Warranty",
                    desc: "We stand behind our reconstruction work.",
                  },
                  {
                    icon: <HardHat size={28} strokeWidth={1.75} />,
                    title: "Professional Restoration Team",
                    desc: "Experienced restoration and construction professionals.",
                  },
                  {
                    icon: <ClipboardList size={28} strokeWidth={1.75} />,
                    title: "Dedicated Project Management",
                    desc: "A consistent point of contact throughout your project.",
                  },
                  {
                    icon: <Hammer size={28} strokeWidth={1.75} />,
                    title: "Full-Service Contractor",
                    desc: "Emergency tarping through complete reconstruction.",
                  },
                ].map(item => (
                  <div key={item.title} className="flex flex-col items-start">
                    <div className="text-[#8DBD42] mb-4">{item.icon}</div>
                    <h3 className="font-bold text-[#3F4143] text-lg font-serif mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#3F4143]/90 text-sm md:text-base leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </Container>
        </Section>

        {/* Project Showcase — real Heritage job, details from the Projects page */}
        <Section bg="none" className="border-t border-gray-100">
          <Container>
            <FadeIn
              className="mb-12 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <span className="overline-label">Our Work</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Storm Damage Repair in Olympia, WA
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                A severe storm brought a tree down on this home. Our work
                included emergency roof tarping, structural repairs, and ceiling
                reconstruction. Drag the slider to compare.
              </p>
            </FadeIn>
            <FadeIn direction="up" className="max-w-4xl mx-auto">
              <BeforeAfterSlider
                before="/photo/proj-storm-before.jpg"
                after="/photo/proj-storm-after.jpg"
                alt="Olympia, WA home hit by a fallen tree in a storm"
              />
            </FadeIn>
            <FadeIn className="text-center mt-12" direction="up">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-[#8DBD42] hover:bg-[#97cf4f] text-[#173d24] px-8 py-4 text-[15px] font-bold transition-colors"
              >
                View Our Restoration Projects <ArrowRight size={18} />
              </Link>
            </FadeIn>
          </Container>
        </Section>

        {/* FAQ — native <details> so every answer is in the HTML */}
        <Section bg="white" className="border-t border-gray-100" id="faq">
          <Container size="narrow">
            <FadeIn className="mb-12 text-center" direction="up">
              <span className="overline-label">Common Questions</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Storm Damage FAQ
              </h2>
            </FadeIn>
            <div className="divide-y divide-[#3F4143]/10 border-y border-[#E6E1D7]">
              {STORM_FAQ.map((f, idx) => (
                <details
                  key={f.question}
                  className="group py-1"
                  open={idx === 0}
                >
                  <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-bold text-[#3F4143] text-[17px] md:text-lg leading-snug">
                      {f.question}
                    </h3>
                    <span className="mt-0.5 w-7 h-7 flex-shrink-0 flex items-center justify-center border border-[#8DBD42]/50 text-[#44781a] transition-transform duration-200 group-open:rotate-45">
                      <Plus size={15} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-6 pr-12 text-[15px] text-[#3F4143]/90 leading-relaxed font-sans">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
            <p className="text-center text-[#3F4143]/80 text-sm md:text-base mt-8 font-sans">
              Water inside too? See our{" "}
              <Link
                href="/services/water-restoration"
                className="text-[#44781a] font-medium underline underline-offset-2 hover:text-[#8DBD42] transition-colors"
              >
                water damage restoration services
              </Link>
              .
            </p>
          </Container>
        </Section>

        {/* Final CTA */}
        <Section bg="charcoal">
          <Container>
            <FadeIn direction="up" className="max-w-3xl mx-auto text-center">
              <span className="text-[#8DBD42] uppercase tracking-[0.25em] text-xs font-black">
                Available 24 Hours a Day
              </span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-white mt-4 font-serif">
                Storm Damage Doesn&apos;t Wait. Neither Do We.
              </h2>
              <p className="text-white/80 text-base md:text-lg leading-relaxed mt-5 font-sans font-light max-w-2xl mx-auto">
                Our team is available 24/7 to respond to storm damage
                emergencies throughout Western Washington.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:+13604561886"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E32B2B] hover:bg-[#c42424] text-white px-8 py-4 text-[15px] font-bold uppercase tracking-[0.05em] transition-colors shadow-lg"
                >
                  <Phone size={18} /> 24/7 Dispatch — (360) 456-1886
                </a>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 hover:border-[#8DBD42] hover:text-[#8DBD42] text-white px-8 py-4 text-[15px] font-bold transition-colors"
                >
                  Request Service
                </Link>
              </div>
              <div className="mt-6">
                <Link
                  href="/resources/faq"
                  className="text-white/60 hover:text-[#8DBD42] text-sm underline underline-offset-4 transition-colors font-sans"
                >
                  Have questions? Read our Restoration FAQ
                </Link>
              </div>
            </FadeIn>
          </Container>
        </Section>
      </div>
    </Layout>
  );
}
