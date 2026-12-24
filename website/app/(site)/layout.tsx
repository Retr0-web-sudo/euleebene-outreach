import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <span id="scroll-progress" aria-hidden="true" />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <SiteEffects />
    </>
  );
}
