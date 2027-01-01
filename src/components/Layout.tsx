import { Outlet } from "react-router-dom";
import NavbarSerifPill from "@/components/navbars/NavbarSerifPill";
import FooterScriptWordmark from "@/components/sections/footer/FooterScriptWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSerifPill
          brand="RASVEDA"
          brandNote="रसवेद"
          navItems={[]}
          button={{
            text: "Inquire Now",
            href: "#contact"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/a97275f4-58df-4b1e-ac03-04bdabdc56fb-1798786280102.png"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="hairline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterScriptWordmark
          brand="RASVEDA"
          ghost="rasveda"
          script="India, in every pinch."
          description="Harvest notes, stone-grinding stories and news on our small-batch spice tins, sent once a season."
          emailPlaceholder="Your email"
          buttonText="Subscribe"
          columns={[
            {
              title: "Explore",
              items: [
                {
                  text: "Our roots",
                  href: "#about"
                },
                {
                  text: "Stone grinding",
                  href: "#process"
                },
                {
                  text: "The collection",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Wisdom",
              items: [
                {
                  text: "In the kitchen",
                  href: "#finishes"
                },
                {
                  text: "Kitchen stories",
                  href: "#testimonials"
                },
                {
                  text: "Questions",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Inquire",
              items: [
                {
                  text: "Send an inquiry",
                  href: "#contact"
                },
                {
                  text: "Stockist partnerships",
                  href: "#contact"
                },
                {
                  text: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          legalLinks={[
            {
              text: "Privacy",
              href: "#"
            },
            {
              text: "Terms",
              href: "#"
            },
            {
              text: "Care guide",
              href: "#faq"
            }
          ]}
          copyright="© 2027 RASVEDA"
          successText="Subscribed, thank you"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          ariaLabel="Footer"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/a97275f4-58df-4b1e-ac03-04bdabdc56fb-1798786280102.png"
        />
      </footer>
    </div>
  );
}
