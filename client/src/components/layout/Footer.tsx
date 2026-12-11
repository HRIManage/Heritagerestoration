import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import { LOCATIONS } from "@/data/locations";

const LOGO = "/photo/heritage-logo-light.png";

interface FooterProps {
  onFaqClick?: () => void;
  onBlogsClick?: () => void;
  onBillOfRightsClick?: () => void;
}

export default function Footer({
  onFaqClick = () => {},
  onBlogsClick = () => {},
  onBillOfRightsClick = () => {},
}: FooterProps) {
  const serviceItems = [
    { label: "Fire Restoration", href: "/services/fire-restoration" },
    { label: "Water Restoration", href: "/services/water-restoration" },
    { label: "Storm Restoration", href: "/services/storm-recovery" },
    { label: "Contents Services", href: "/services/contents-services" },
    { label: "Commercial Restoration", href: "/commercial" },
  ];

  const resourceItems = [
    { label: "FAQ", href: "/resources/faq", action: onFaqClick },
    { label: "Blogs", href: "/resources/blog", action: onBlogsClick },
    {
      label: "Homeowner Bill of Rights",
      href: "/resources/bill-of-rights",
      action: onBillOfRightsClick,
    },
  ];

  return (
    <footer className="bg-[#173d24] text-white pt-24 pb-10 border-t-[3px] border-[#8DBD42]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/">
              <img
                src={LOGO}
                alt="Heritage Restoration"
                className="h-[84px] w-auto mb-6 cursor-pointer"
              />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Professional fire, water, and storm restoration services serving
              Washington State since 2004. Locally owned and operated,
              representing your interests, not the insurance company's.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/people/Heritage-Restoration/61596898621251/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Restoration on Facebook"
                className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#8DBD42] hover:text-[#173d24] transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/heritagerestoration_wa?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Restoration on Instagram"
                className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#8DBD42] hover:text-[#173d24] transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[#8DBD42] font-semibold uppercase text-[12px] tracking-[0.22em] mb-6">
              Services
            </h2>
            <ul className="space-y-4">
              {serviceItems.map(item => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#8DBD42] text-sm font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[#8DBD42] font-semibold uppercase text-[12px] tracking-[0.22em] mb-6">
              Resources
            </h2>
            <ul className="space-y-4">
              {resourceItems.map(item => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#8DBD42] text-sm font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-white/80 hover:text-[#8DBD42] text-sm font-medium transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[#8DBD42] font-semibold uppercase text-[12px] tracking-[0.22em] mb-6">
              Office Locations
            </h2>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-[#8DBD42] flex-shrink-0 mt-1"
                />
                <span className="text-white/80 font-medium">
                  <strong className="text-white block mb-1">
                    North (Lacey · Olympia):
                  </strong>
                  <a
                    href="https://maps.google.com/?q=8695+Martin+Way+E+Unit+103+Lacey+WA+98516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8DBD42] hover:underline transition-colors"
                  >
                    8695 Martin Way E, Unit 103
                    <br />
                    Lacey, WA 98516
                  </a>
                  <a
                    href="tel:+13604561886"
                    className="block mt-1 font-bold text-[#8DBD42] hover:text-white transition-colors"
                  >
                    (360) 456-1886
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-[#8DBD42] flex-shrink-0 mt-1"
                />
                <span className="text-white/80 font-medium">
                  <strong className="text-white block mb-1">
                    South (Chehalis · Lewis County):
                  </strong>
                  <a
                    href="https://maps.google.com/?q=1581+N.+National+Ave+Chehalis+WA+98532"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8DBD42] hover:underline transition-colors"
                  >
                    1581 N. National Ave
                    <br />
                    Chehalis, WA 98532
                  </a>
                  <a
                    href="tel:+13603451015"
                    className="block mt-1 font-bold text-[#8DBD42] hover:text-white transition-colors"
                  >
                    (360) 345-1015
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#8DBD42] flex-shrink-0" />
                <a
                  href="tel:+13604561886"
                  className="text-white/80 hover:text-[#8DBD42] font-bold transition-colors"
                >
                  (360) 456-1886
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#8DBD42] flex-shrink-0" />
                <a
                  href="mailto:office@firewaterstorm.com"
                  className="text-white/80 hover:text-[#8DBD42] font-bold transition-colors"
                >
                  office@firewaterstorm.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas */}
        <div className="pt-10 mb-12 border-t border-white/10">
          <h2 className="text-[#8DBD42] font-semibold uppercase text-[12px] tracking-[0.22em] mb-6">
            Service Areas
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {LOCATIONS.map(loc => (
              <Link
                key={loc.slug}
                href={`/service-area/${loc.slug}`}
                className="text-white/80 hover:text-[#8DBD42] text-sm font-medium transition-colors"
              >
                {loc.name}, WA
              </Link>
            ))}
            <Link
              href="/service-areas"
              className="text-[#8DBD42] hover:underline text-sm font-bold transition-colors"
            >
              View All Areas →
            </Link>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/80 text-[12px] font-medium uppercase tracking-[0.16em]">
            © 2026 Heritage Restoration Inc. All Rights Reserved. | License
            #HERITRI964J2 | IICRC Certified Firm
          </p>
          <div className="flex gap-6 text-white/80 text-[12px] font-medium uppercase tracking-[0.16em]">
            <Link href="/privacy" className="hover:text-[#8DBD42] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#8DBD42] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
