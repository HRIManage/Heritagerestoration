import {
  Zap,
  Thermometer,
  Droplets,
  CheckCircle,
  Phone,
  Camera,
  FileText,
  Users,
  Award,
  MapPin,
  ShieldCheck,
  HardHat,
  ClipboardList,
  Hammer,
  MoveHorizontal,
  Maximize2,
  ArrowRight,
  X,
} from "lucide-react";
import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Link } from "wouter";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { WATER_SERVICE_SCHEMA, buildBreadcrumbSchema } from "@/seo";

/**
 * Featured restoration projects — real Heritage jobs with verified details
 * (location, loss type, scope) carried over from the Projects page. The two
 * photos per project are genuine before/after shots of the same job; they are
 * cropped to a common frame so the comparison slider wipes cleanly.
 */
type ShowcaseProject = {
  type: string;
  title: string;
  location: string;
  before: string;
  after: string;
  desc: string;
};

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    type: "Water Restoration",
    title: "Residential Water Mitigation & Rebuild",
    location: "Auburn, WA",
    before: "/photo/Hill Before.jpg",
    after: "/photo/Hill After.jpg",
    desc: "Complete kitchen water mitigation and structural reconstruction following a major pipe burst. Included full cabinetry and drywall repairs.",
  },
];

/** Interactive before/after comparison slider (drag anywhere on the image). */
function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  onEnlarge,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  onEnlarge: () => void;
}) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  return (
    <div
      ref={ref}
      className="group relative w-full aspect-[3/2] overflow-hidden select-none touch-none bg-[#173d24] cursor-ew-resize shadow-[0_18px_40px_rgba(23,61,36,0.12)]"
      onPointerDown={e => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={e => {
        if (dragging.current) update(e.clientX);
      }}
      onPointerUp={e => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <img
        src={after}
        alt={afterAlt}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <img
        src={before}
        alt={beforeAlt}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className="pointer-events-none absolute top-3 left-3 bg-[#3F4143]/90 text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider font-sans">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 bg-[#8DBD42] text-[#173d24] px-3 py-1 text-[11px] font-bold uppercase tracking-wider font-sans">
        After
      </span>
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/90"
        style={{ left: `${pos}%`, transform: "translateX(-1px)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#173d24] shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
          <MoveHorizontal size={18} />
        </div>
      </div>
      <button
        type="button"
        aria-label="Enlarge project photos"
        onPointerDown={e => e.stopPropagation()}
        onClick={onEnlarge}
        className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center bg-white/90 text-[#173d24] hover:bg-white transition-colors cursor-pointer"
      >
        <Maximize2 size={16} />
      </button>
    </div>
  );
}

/** Full-screen viewer for a project's before/after photos. */
function Lightbox({
  project,
  onClose,
}: {
  project: ShowcaseProject;
  onClose: () => void;
}) {
  const [which, setWhich] = useState<"before" | "after">("after");
  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} photos`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
      >
        <X size={28} />
      </button>
      <img
        src={which === "before" ? project.before : project.after}
        alt={`${project.title} — ${which}`}
        className="max-h-[80vh] max-w-[92vw] object-contain shadow-2xl"
        onClick={e => e.stopPropagation()}
      />
      <div className="mt-4 flex gap-2" onClick={e => e.stopPropagation()}>
        {(["before", "after"] as const).map(k => (
          <button
            key={k}
            type="button"
            onClick={() => setWhich(k)}
            className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              which === k
                ? "bg-[#8DBD42] text-[#173d24]"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WaterRestoration() {
  const [lightbox, setLightbox] = useState<ShowcaseProject | null>(null);
  const services = [
    {
      icon: <Zap size={32} />,
      title: "Emergency Water Removal",
      desc: "We respond 24/7 to remove standing water from your property, minimize further damage, and begin the restoration process.",
      img: "/photo/water2-flooded-hall.jpg",
    },
    {
      icon: <Thermometer size={32} />,
      title: "Moisture Detection",
      desc: "We identify hidden moisture behind walls, beneath flooring, and throughout affected areas to determine the full extent of the water damage.",
      img: "/photo/water2-flir-meter.jpg",
    },
    {
      icon: <Droplets size={32} />,
      title: "Structural Drying",
      desc: "We use professional drying equipment and monitor moisture levels throughout the drying process to help protect your property and preserve salvageable materials.",
      img: "/photo/water2-air-movers.jpg",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Cleaning & Sanitization",
      desc: "We clean and treat affected areas as needed to address contamination, reduce the risk of mold growth, and prepare your property for restoration.",
      img: "/photo/water2-containment.jpg",
    },
  ];

  return (
    <Layout>
      <Helmet>
        <title>Water Damage Restoration in Western Washington | Heritage Restoration</title>
        <meta
          name="description"
          content="Professional 24/7 water damage mitigation, dryout, and mold prevention services in Washington State. Rapid emergency response."
        />
        <link
          rel="canonical"
          href="https://www.firewaterstorm.com/services/water-restoration"
        />
        <meta
          property="og:title"
          content="Water Damage Restoration in Western Washington | Heritage Restoration"
        />
        <meta
          property="og:description"
          content="24/7 water extraction, structural drying, and mold prevention by IICRC-certified technicians across Western Washington. Direct insurance billing."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.firewaterstorm.com/services/water-restoration"
        />
        <meta
          property="og:image"
          content="https://www.firewaterstorm.com/photo/20240403_095638.jpg"
        />
        <script type="application/ld+json">
          {JSON.stringify(WATER_SERVICE_SCHEMA)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Services", url: "/services/water-restoration" },
              { name: "Water Restoration", url: "/services/water-restoration" },
            ])
          )}
        </script>
      </Helmet>

      <div className="min-h-screen bg-brand-linen pt-[120px] sm:pt-[116px] lg:pt-[132px]">
        {/* Hero Section */}
        <section className="relative text-white overflow-hidden border-b border-[#8DBD42]/20 min-h-[380px] md:min-h-[480px] lg:min-h-[calc(100svh-132px)]">
          <img
            src="/photo/water-flooded-hallway.jpg"
            alt="Flooded home hallway during an emergency water damage restoration by Heritage Restoration"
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
                  24/7 Emergency Water Damage Restoration
                </h1>
                <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-sans font-light">
                  Professional water removal, structural drying, and complete
                  property reconstruction. Serving homeowners and businesses
                  throughout Western Washington since 2004.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="tel:+13604561886"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#8DBD42] hover:bg-[#97cf4f] text-[#173d24] px-7 py-4 text-[15px] font-bold transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)] active:translate-y-0 w-full sm:w-auto"
                  >
                    <Phone size={18} className="stroke-[2.5]" aria-hidden="true" />{" "}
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
                Our Water Damage Services
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                From burst pipes to major flooding, our IICRC-certified crews
                deliver emergency water removal, water mitigation, and complete
                restoration for homes and businesses in{" "}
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
              {services.map((item, idx) => {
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
                        alt={item.title}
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
                    From Water Damage to Complete Restoration
                  </h2>
                </FadeIn>
                <FadeIn
                  delay={0.1}
                  direction="up"
                  className="space-y-4 text-white/80 font-sans font-light"
                >
                  <p className="text-base md:text-lg leading-relaxed">
                    Water removal is only the beginning. Heritage Restoration
                    handles every stage of the recovery process, from emergency
                    mitigation and structural drying to complete reconstruction.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed">
                    Our team manages the repairs needed to restore your
                    property, including drywall, flooring, cabinetry,
                    countertops, and structural repairs. By working with one
                    contractor throughout the process, you avoid the
                    inconvenience of coordinating multiple companies.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2} direction="up">
                  <ul className="space-y-3 font-sans text-sm md:text-base text-white/90">
                    {[
                      "Emergency water mitigation",
                      "Structural drying and moisture monitoring",
                      "Contents cleaning and restoration",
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
                    src="/photo/water-reconstruction-kitchen.jpg"
                    alt="Kitchen rebuilt by Heritage Restoration with new cabinetry, quartz countertops, and hardwood flooring"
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
                  desc: "Detailed photographs, moisture readings, and documentation of affected areas.",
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
            <FadeIn className="mb-16 text-center max-w-3xl mx-auto" direction="up">
              <span className="overline-label">What to Expect</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Our Water Damage Restoration Process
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
                    title: "Water Removal & Mitigation",
                    desc: "We remove standing water and affected materials as necessary to prevent further damage.",
                  },
                  {
                    num: "03",
                    title: "Structural Drying",
                    desc: "We install drying equipment and monitor moisture levels until affected materials reach appropriate drying standards.",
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
            <FadeIn className="mb-16 text-center max-w-3xl mx-auto" direction="up">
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
                    desc: "Emergency mitigation through complete reconstruction.",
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

        {/* Project Showcase */}
        <Section bg="none" className="border-t border-gray-100">
          <Container>
            <FadeIn
              className="mb-16 text-center max-w-3xl mx-auto"
              direction="up"
            >
              <span className="overline-label">Our Work</span>
              <h2 className="text-3xl md:text-4.5xl font-bold text-[#3F4143] mt-2 font-serif">
                Real Projects. Complete Restoration.
              </h2>
              <p className="text-[#3F4143]/90 text-base md:text-lg leading-relaxed mt-5 font-sans font-light">
                From unexpected water damage to fully restored homes and
                businesses, explore the work completed by our restoration and
                construction teams.
              </p>
            </FadeIn>

            <div className="space-y-20 lg:space-y-28 max-w-6xl mx-auto">
              {SHOWCASE_PROJECTS.map((p, idx) => (
                <FadeIn
                  key={p.title}
                  direction="up"
                  className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center"
                >
                  <div className={idx % 2 ? "lg:order-2" : ""}>
                    <BeforeAfterSlider
                      before={p.before}
                      after={p.after}
                      beforeAlt={`${p.title} before restoration`}
                      afterAlt={`${p.title} after restoration`}
                      onEnlarge={() => setLightbox(p)}
                    />
                  </div>
                  <div className={idx % 2 ? "lg:order-1 lg:pr-6" : "lg:pl-6"}>
                    <span className="text-[#44781a] font-extrabold uppercase text-xs tracking-[0.2em] font-sans">
                      {p.type}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#3F4143] mt-3 font-serif">
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[#3F4143]/80 font-semibold mt-3 text-sm font-sans">
                      <MapPin size={15} className="text-[#8DBD42]" />
                      <span>{p.location}</span>
                    </div>
                    <p className="text-[#3F4143]/90 text-base leading-relaxed mt-4 font-sans font-light">
                      {p.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn className="text-center mt-16" direction="up">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-[#8DBD42] hover:bg-[#97cf4f] text-[#173d24] px-8 py-4 text-[15px] font-bold transition-colors"
              >
                View Our Restoration Projects <ArrowRight size={18} />
              </Link>
            </FadeIn>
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
                Water Damage Doesn&apos;t Wait. Neither Do We.
              </h2>
              <p className="text-white/80 text-base md:text-lg leading-relaxed mt-5 font-sans font-light max-w-2xl mx-auto">
                Our team is available 24/7 to respond to water damage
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
                  Have questions? Read our Water Damage FAQ
                </Link>
              </div>
            </FadeIn>
          </Container>
        </Section>
      </div>

      {lightbox && (
        <Lightbox
          key={lightbox.title}
          project={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </Layout>
  );
}
