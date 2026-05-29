import Nav from "./components/Nav";
import Hero from "./components/Hero";
import PlatformStrip from "./components/PlatformStrip";
import Statement from "./components/Statement";
import Figures from "./components/Figures";
import Feature from "./components/Feature";
import Stats from "./components/Stats";
import Process from "./components/Process";
import Testimonial from "./components/Testimonial";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { Reveal } from "./components/Reveal";
import {
  GoogleScene,
  OtaScene,
  SocialScene,
  WebScene,
  DashboardScene,
} from "./components/iso/Scenes";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PlatformStrip />
        <Statement />
        <Figures />

        <section
          id="services"
          className="mx-auto max-w-7xl px-5 pt-24 pb-8 sm:px-8 sm:pt-32 sm:pb-12"
        >
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
                What we do
              </p>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-5xl">
                Everything your business needs to win online — handled.
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 divide-y divide-line sm:mt-12">
            <Feature
              index="01"
              eyebrow="Google presence"
              title="Own your spot on Google."
              body="When someone searches for what you offer, you should be the obvious choice — with photos, hours, reviews, and directions that earn the click."
              bullets={[
                "Optimised Google Business Profile",
                "Local SEO & Google Maps ranking",
                "Review generation & responses",
                "Posts, offers & Q&A management",
              ]}
              scene={<GoogleScene />}
            />
            <Feature
              reverse
              index="02"
              eyebrow="Travel & booking platforms"
              title="List where travellers actually book."
              body="From MakeMyTrip to Booking.com, we set up and manage your listings so your rooms, rates, and photos look their best on every channel."
              bullets={[
                "Listings on MMT, Booking, Agoda & more",
                "Rate, photo & inventory updates",
                "Review & rating management",
                "Channel performance tracking",
              ]}
              scene={<OtaScene />}
            />
            <Feature
              index="03"
              eyebrow="Social media"
              title="Show up in the feed — consistently."
              body="We plan, create, and schedule content that looks like your brand and brings in followers who turn into customers."
              bullets={[
                "Monthly content calendar",
                "Reels, posts & stories",
                "Community & DM management",
                "Paid social campaigns",
              ]}
              scene={<SocialScene />}
            />
            <Feature
              reverse
              index="04"
              eyebrow="Website"
              title="A website that turns lookers into bookers."
              body="Fast, beautiful, and built to convert — with direct booking, your story, and everything a guest needs to say yes."
              bullets={[
                "Conversion-focused design",
                "Direct booking & enquiries",
                "Mobile-first & lightning fast",
                "SEO foundations built in",
              ]}
              scene={<WebScene />}
            />
            <Feature
              index="05"
              eyebrow="Management dashboard"
              title="Run it all from one place."
              body="Bookings, reviews, messages, and analytics from every platform — together in a single dashboard built for busy owners."
              bullets={[
                "Unified bookings & reviews",
                "Performance analytics",
                "Content scheduling",
                "Alerts that actually matter",
              ]}
              scene={<DashboardScene />}
            />
          </div>
        </section>

        <Stats />
        <Process />
        <Testimonial />
        {/* <CTASection /> */}
      </main>
      <Footer />
    </>
  );
}
