import { ReactNode } from "react";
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
export function SiteShell({ children }: LayoutProps) {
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
