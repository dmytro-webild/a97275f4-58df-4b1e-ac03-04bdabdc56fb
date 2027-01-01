import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="RASVEDA"
          cta={{
            text: "Send an Inquiry",
            href: "#contact-visit-arch"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/a97275f4-58df-4b1e-ac03-04bdabdc56fb-1798786755119.png"
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="RASVEDA"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Our Roots",
                  href: "#services"
                },
                {
                  text: "The Collection",
                  href: "#product-shop-niche"
                }
              ]
            },
            {
              title: "Wisdom",
              links: [
                {
                  text: "Our Wisdom",
                  href: "#metrics-plus-count"
                },
                {
                  text: "Kitchen & FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Send an Inquiry",
                  href: "#contact-visit-arch"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2027 RASVEDA. India, in every pinch."
          toTopText="Back to top"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/a97275f4-58df-4b1e-ac03-04bdabdc56fb-1798786755119.png"
        />
      </footer>
    </div>
  );
}
