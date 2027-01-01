import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ProductShopNiche from "@/components/sections/product/ProductShopNiche";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactVisitArch from "@/components/sections/contact/ContactVisitArch";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="RASVEDA SPICES"
          script="India"
          labelLeft="Rooted in tradition"
          labelRight="Rich in taste"
          marquee={[
            "Chilli red",
            "Turmeric gold",
            "Coriander green",
            "Stone ground",
            "Sun dried"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/natural-spa-sand-bowls-leaves_23-2148724057.jpg?_wi=1"
          imageAlt="bowls of colorful spice powders"
          cta={{
            text: "Send an inquiry",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="product-shop-niche" data-webild-section="ProductShopNiche" data-webild-section-id="ProductShopNiche-1" data-section="product-shop-niche">
        <ProductShopNiche
          buyText="Ask for price"
          soldOutText="Sold out"
          title="Meet The Collection"
          items={[
            {
              name: "Lal Agni – Mirch Powder",
              price: "On inquiry",
              description: "Deep crimson mirch powder with warm heat, packed fresh in 250 g.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798786201929-r6hicvec.png",
              imageAlt: "Lal Agni – Mirch Powder",
              href: "#contact-visit-arch"
            },
            {
              name: "Swarna – Haldi Powder",
              price: "On inquiry",
              description: "Luminous golden haldi powder with earthy aroma, 250 g, 0% dyes.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798786216457-snh75t2z.png",
              imageAlt: "Swarna – Haldi Powder",
              href: "#contact-visit-arch"
            },
            {
              name: "Dhuni – Dhaniya Powder",
              price: "On inquiry",
              description: "Fragrant dhaniya powder with warm citrus notes, 250 g, 0% fillers.",
              imageSrc: "https://img.b2bpic.net/free-photo/indian-spice-heap-coriander-powder-dhaniya-powder-chinese-parsley-dried-seeds-selective-focus_466689-75823.jpg",
              imageAlt: "Indian spice Heap of Coriander powder or Dhaniya Powder or Chinese parsley dried seeds, selective focus",
              href: "#contact-visit-arch"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Traditional farming",
              description: "Single-origin chillies, turmeric and coriander grown on small family farms in rich Indian soil.",
              imageSrc: "https://img.b2bpic.net/free-photo/rice-teresses_72229-1049.jpg",
              imageAlt: "people working in terraced rice fields"
            },
            {
              title: "Heirloom seeds",
              description: "Heritage spice crops sown ahead of the monsoon for deep pigment and natural aroma.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-assortment-delicious-raw-spices_23-2148882524.jpg",
              imageAlt: "top view assortment of raw spices"
            },
            {
              title: "Sun-dried harvest",
              description: "Harvested pods and roots spread beneath open sun to lock in heat and colour.",
              imageSrc: "https://img.b2bpic.net/free-photo/different-indian-spices_23-2147684883.jpg",
              imageAlt: "assortment of various indian spices"
            },
            {
              title: "Hand-sorted crop",
              description: "Each batch is sorted by hand at the farm with 0% fillers or dyes added.",
              imageSrc: "https://img.b2bpic.net/free-photo/aromatic-spices-near-containes_23-2147894676.jpg",
              imageAlt: "aromatic spices in small containers"
            },
            {
              title: "Earth to table",
              description: "Pure single-origin harvests packed fresh in 250 g batches straight from the land.",
              imageSrc: "https://img.b2bpic.net/free-photo/natural-spa-sand-bowls-leaves_23-2148724057.jpg?_wi=2",
              imageAlt: "bowls of colorful spice powders"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/sunset-terraced-rice-fields_23-2152006044.jpg"
          imageAlt="Sunset over terraced rice fields"
          cta={{
            text: "See Collection",
            href: "#product-shop-niche"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="HERITAGE"
          quote="We sun-dry fiery chillies, earthen turmeric, and crisp coriander until their oils wake."
          credit="Ethan Fletcher, founder and curator"
          imageSrc="https://img.b2bpic.net/free-photo/still-life-with-various-spices_23-2149444684.jpg"
          imageAlt="Still life with various spices"
          items={[
            {
              title: "Bowls of pure colour",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-different-seasonings-inside-pots-dark-space_140725-76001.jpg",
              imageAlt: "Top view different seasonings inside pots on dark space"
            },
            {
              title: "The raw harvest",
              imageSrc: "https://img.b2bpic.net/free-photo/assortment-vibrant-spices-herbs-bowls-dark-stone-background_84443-72379.jpg",
              imageAlt: "Assortment of Vibrant Spices and Herbs in Bowls on a Dark Stone Background"
            },
            {
              title: "Brass & spice vessels",
              imageSrc: "https://img.b2bpic.net/free-photo/breakfast-with-cereals_23-2148130513.jpg",
              imageAlt: "Breakfast with cereals"
            },
            {
              title: "Whole seeds & pods",
              imageSrc: "https://img.b2bpic.net/free-photo/coriander-seeds_1339-262.jpg",
              imageAlt: "Coriander seeds"
            },
            {
              title: "The curing shelf",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-various-spices_23-2149444678.jpg",
              imageAlt: "Still life with various spices"
            },
            {
              title: "Measured on timber",
              imageSrc: "https://img.b2bpic.net/free-photo/spices-beans-colorful-raw-inside-silver-spoons-wooden-rustic-floor_179666-728.jpg",
              imageAlt: "Spices beans colorful raw inside silver spoons on a wooden rustic floor"
            }
          ]}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Some wisdom is never written. It is passed down."
          items={[
            {
              value: 3,
              label: "Heritage spices"
            },
            {
              value: 250,
              suffix: " g",
              label: "Packed fresh"
            },
            {
              value: 0,
              suffix: "%",
              label: "Fillers or dyes"
            }
          ]}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="More than an ingredient. A memory."
          script="From the kitchen"
          items={[
            {
              title: "How are the spices sourced?",
              description: "We work directly with small-scale Indian farmers who harvest each crop in season."
            },
            {
              title: "Are there any preservatives or artificial colours?",
              description: "No. Every powder is pure, unadulterated spice ground in small batches."
            },
            {
              title: "How can I order Rasveda?",
              description: "Send us a message through the inquiry form on this page for individual or trade orders."
            },
            {
              title: "How should I store the powders?",
              description: "Keep each 250 g pack sealed in a cool, dry brass or glass jar away from steam and sunlight."
            },
            {
              title: "How do they bloom in cooking?",
              description: "A pinch in hot ghee fills the house before the first dish reaches the table, releasing warm aroma."
            }
          ]}
          cta={{
            text: "Send an inquiry",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Swarna haldi opens warm and earthy, like sun-dried roots ground fresh for a courtyard feast.",
              name: "Abigail Barnes",
              role: "Food Historian"
            },
            {
              quote: "Lal Agni mirch brings deep red colour and steady warmth that mirrors my ancestral kitchen.",
              name: "Jordan Sullivan",
              role: "Traditional Chef"
            },
            {
              quote: "No fillers or dyes, and pure aroma fills the room once each 250 g pack opens.",
              name: "Molly Webb",
              role: "Culinary Writer"
            },
            {
              quote: "You taste clean harvest soil in every pinch of Dhuni dhaniya, kept honest from field to jar.",
              name: "Tyler Graham",
              role: "Spice Farmer"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/spoon-with-spices-near-tins-dish_23-2147894903.jpg"
          imageAlt="Spoon with spices near tins and dish"
          ariaLabel="Spoken by Tradition"
        />
      </div>

      <div id="contact-visit-arch" data-webild-section="ContactVisitArch" data-webild-section-id="ContactVisitArch-1" data-section="contact-visit-arch">
        <ContactVisitArch
          title="Write to RASVEDA"
          script="namaste"
          openTitle="Direct spice inquiries"
          nameLabel="Your name"
          emailLabel="Email address"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Spices or wholesale inquiry"
          submitText="Send an inquiry"
          sentText="Thank you, we will reply soon"
          sendingText="Sending inquiry..."
          errorText="Could not send, please retry"
          address=""
          phone=""
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
