import { Outlet } from "react-router-dom";
import NavbarSealCornerMedia from "@/components/navbars/NavbarSealCornerMedia";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCornerMedia
          brand="Seasons Landscapers"
          cta={{
            text: "Book a Site Visit",
            href: "#contact-visit-arch"
          }}
          logoSrc="/logo.png"
          logoDarkSrc="/logo-dark.png"
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Seasons Landscapers"
          phone="+91 9900053707"
          email="seasonslandscapersinfo@gmail.com"
          address={[
            "5929",
            "Opp. Pushkarni School",
            "Vijaynagar 2nd Stage",
            "Mysuru",
            "Karnataka 570017"
          ]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Portfolio",
                  href: "#gallery"
                },
                {
                  text: "Maintenance",
                  href: "#pricing"
                },
                {
                  text: "About",
                  href: "#about"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Process",
                  href: "#process"
                },
                {
                  text: "Philosophy",
                  href: "#metrics-plus-count"
                },
                {
                  text: "Team",
                  href: "#team"
                },
                {
                  text: "Contact",
                  href: "#contact-visit-arch"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Seasons Landscapers. All rights reserved."
          toTopText="To top"
          logoSrc="/logo-dark.png"
        />
      </footer>
    </div>
  );
}
