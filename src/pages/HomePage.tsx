import { lazy } from "react";
import HeroJewelDial from "@/components/sections/hero/HeroJewelDial";
import ProductShopArchCapsule from "@/components/sections/product/ProductShopArchCapsule";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import ProcessExplodedParts from "@/components/sections/features/ProcessExplodedParts";
import FeaturesVerticalWordmark from "@/components/sections/features/FeaturesVerticalWordmark";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderJewelReveal from "@/components/loaders/LoaderJewelReveal";

const Custom3d = lazy(() => import("@/components/custom/Custom3d").then((m) => ({ default: m.Custom3d })));

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        scale={1.44}
        model={<Custom3d />}
      />

      <LoaderJewelReveal
        brand="RASVEDA"
        script="awakening the spices"
        exitAt={1.8}
      />

      <div id="hero" data-webild-section="HeroJewelDial" data-webild-section-id="HeroJewelDial-1" data-section="hero">
        <HeroJewelDial
          script="Wisdom of spices"
          title="RASVEDA"
          ghost="heritage"
          description="Rooted in tradition. Rich in taste. Authentic, hand-ground Indian spices crafted for warmth and depth."
          primaryButton={{
            text: "Discover our roots",
            href: "#about"
          }}
          items={[
            {
              label: "Craft",
              value: "Hand-ground spice"
            },
            {
              label: "Weight",
              value: "250 g each"
            }
          ]}
          introDelay={1.8}
          model={{
            rx: 24,
            ry: -30,
            rz: 12,
            scale: 0.72,
            sm: {
              scale: 0.8
            }
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/still-life-with-various-spices_23-2149444652.jpg"
          productImageAlt="various spices in bowls"
        />
      </div>

      <div id="product-shop-arch-capsule" data-webild-section="ProductShopArchCapsule" data-webild-section-id="ProductShopArchCapsule-1" data-section="product-shop-arch-capsule">
        <ProductShopArchCapsule
          buyText="Inquire to buy"
          soldOutText="Sold out"
          title="The Collection"
          items={[
            {
              name: "Lal Agni – Mirch Powder",
              price: "₹499",
              description: "250 g vibrant stone-ground red chilli powder.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798786216457-snh75t2z.png",
              imageAlt: "Lal Agni – Mirch Powder",
              href: "#contact"
            },
            {
              name: "Swarna – Haldi Powder",
              price: "₹599",
              description: "250 g golden heirloom turmeric powder.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-condiments-powder-concept_23-2148578454.jpg",
              imageAlt: "High angle of condiments powder concept",
              href: "#contact"
            },
            {
              name: "Dhuni – Dhaniya Powder",
              price: "₹449",
              description: "250 g aromatic slow-ground coriander powder.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798786201929-r6hicvec.png",
              imageAlt: "Dhuni – Dhaniya Powder",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="about">
        <AboutBigTypeStack
          title="RASVEDA"
          script="from the earth"
          ghost="earth"
          lines={[
            "before",
            "flavour",
            "came",
            "the",
            "soil"
          ]}
          items={[
            {
              title: "From living soil",
              description: "Every grain begins in sun-drenched Indian fields, tended by family growers and harvested at peak aroma."
            },
            {
              title: "Harvested in season",
              description: "Chillies, turmeric, and coriander are picked at full maturity across Indian farms, then sun-dried slowly to hold their colour and fragrance."
            }
          ]}
          model={{
            rx: -18,
            ry: 32,
            rz: -10,
            scale: 0.7,
            sm: {
              scale: 0.8
            }
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/mortar-pestle-with-turmeric-spices_23-2152002837.jpg"
          productImageAlt="Mortar and pestle with turmeric and spices"
        />
      </div>

      <div id="process" data-webild-section="ProcessExplodedParts" data-webild-section-id="ProcessExplodedParts-1" data-section="process">
        <ProcessExplodedParts
          ariaLabel="Traditional stone grinding spice process"
          items={[
            {
              name: "Sun drying"
            },
            {
              name: "Dry roast"
            },
            {
              name: "Stone grind"
            },
            {
              name: "Fine sieve"
            },
            {
              name: "Batch seal"
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/tasty-spices_23-2147684840.jpg"
          productImageAlt="Tasty spices"
        />
      </div>

      <div id="finishes" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="finishes">
        <FeaturesVerticalWordmark
          title="Spice"
          script="More than an ingredient. A memory."
          items={[
            {
              title: "Brass and copper",
              description: "Heavy-bottomed utensils hold steady warmth over a low flame, letting spices bloom gently in ghee or oil until the kitchen fills with fragrance."
            },
            {
              title: "Balanced daily heat",
              description: "Layers of gentle warmth, bright citrus notes, and natural colour shaped for everyday dals, slow-simmered curries, and family recipes handed down."
            },
            {
              title: "Pure ground spice",
              description: "No fillers, starch, or added dye ever touch the shelf. Only whole, sun-cured harvests offering unmistakable aroma from the very first pinch."
            }
          ]}
          model={{
            rx: 20,
            ry: 200,
            rz: 8,
            scale: 0.85,
            sm: {
              scale: 0.9
            }
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/spoon-with-spices-near-tins-dish_23-2147894903.jpg"
          productImageAlt="Spoon with spices near tins and dish"
        />
      </div>

      <div id="gallery" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="gallery">
        <GallerySinglePart
          counter="01 / 03"
          script="the pigment"
          ghost="rasveda"
          title="Pure Pigment"
          description="Finely sifted crimson chilli, golden turmeric, and earthy coriander, free of fillers so every pinch glows with natural spice oils."
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/high-angle-spoons-with-colorful-powder_23-2148583695.jpg"
          productImageAlt="High angle spoons with colorful powder"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="03 spices"
          script="meet the collection"
          title="Three spices. One soul."
          description="Lal Agni, Swarna, and Dhuni. Each packed in a 250 g tin."
          items={[
            {
              name: "Lal Agni",
              price: "₹499",
              features: [
                "Mirch powder, 250 g",
                "Sourced from Guntur",
                "Clean, lingering heat",
                "Hand-ground small batch"
              ],
              button: {
                text: "Experience the collection",
                href: "#contact"
              }
            },
            {
              name: "Swarna",
              price: "₹599",
              features: [
                "Haldi powder, 250 g",
                "Lakadong turmeric",
                "Naturally high curcumin",
                "Deep golden colour"
              ],
              button: {
                text: "Experience the collection",
                href: "#contact"
              }
            },
            {
              name: "Dhuni",
              price: "₹449",
              features: [
                "Dhaniya powder, 250 g",
                "Whole fragrant seeds",
                "Roasted before grinding",
                "Earthy, citrus finish"
              ],
              button: {
                text: "Experience the collection",
                href: "#contact"
              }
            }
          ]}
          media="image"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          script="kitchen notes"
          ghost="dhanyavaad"
          items={[
            {
              quote: "Swarna haldi opens warm and earthy the moment it hits hot ghee.",
              name: "Abigail Barnes",
              role: "Head chef, Saffron Table"
            },
            {
              quote: "Lal Agni brings bright heat and deep colour without overpowering the dish.",
              name: "Jordan Sullivan",
              role: "Critic, Table & Grain"
            },
            {
              quote: "Dhuni dhaniya smells freshly crushed every time I open the 250 g pack.",
              name: "Molly Webb",
              role: "Home cook, Spice Journal"
            },
            {
              quote: "Stone grinding keeps the natural oils intact. You taste it in every tadka.",
              name: "Tyler Graham",
              role: "Chef, Copper Hearth"
            },
            {
              quote: "Quiet packaging, remarkable aroma, and three spices that actually honour tradition.",
              name: "Natalie Bennett",
              role: "Founder, Pantry & Mortar"
            }
          ]}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          script="before you inquire"
          title="Our wisdom"
          items={[
            {
              question: "Where are Rasveda spices grown?",
              answer: "We source directly from traditional Indian family farms, including Guntur chilli and Lakadong turmeric."
            },
            {
              question: "Are the spices pure and heirloom?",
              answer: "Yes. Every batch uses single-origin, non-hybrid harvests with no added colour or fillers."
            },
            {
              question: "How are the spices ground?",
              answer: "Each spice is slow stone-ground in small batches to protect its natural oils and aroma."
            },
            {
              question: "What pack size do the spices come in?",
              answer: "Lal Agni Mirch, Swarna Haldi, and Dhuni Dhaniya are each packed in 250 g portions to keep them fresh from the first pinch to the last."
            },
            {
              question: "How should I store Rasveda spices at home?",
              answer: "Keep each spice sealed tightly in a cool, dry place away from direct sunlight. Avoid using a wet spoon so the natural aroma and colour remain intact."
            },
            {
              question: "How can I order or ask about bulk packs?",
              answer: "Send us an inquiry through the contact form on this site with the spices and quantities you need. Our team will respond with availability and next steps."
            }
          ]}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          script="inquire"
          title="Send an Inquiry"
          details={[
            {
              label: "Email",
              value: "hello@example.com",
              href: "#contact"
            },
            {
              label: "Phone",
              value: "+00 000 000 000",
              href: "#contact"
            },
            {
              label: "Inquiries",
              value: "Tins and stockist partnerships"
            },
            {
              label: "Response",
              value: "Within one working day"
            }
          ]}
          submitText="Send an inquiry"
          media="image"
          nameLabel="Name"
          emailLabel="Email"
          messageLabel="Message"
          successText="Thank you. We will reply to your Rasveda inquiry within one working day."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
