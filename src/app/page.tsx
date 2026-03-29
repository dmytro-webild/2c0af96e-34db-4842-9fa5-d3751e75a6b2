"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="AgencyCore"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Scaling Brands Through Social Mastery"
      description="We craft premium social narratives that captivate, convert, and command attention. Partner with the elite standard in digital growth."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-high-end-abstract-photography-shot-of--1774783599507-7280c6c8.png"
      imageAlt="High-end agency office aesthetic"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="A Legacy of Digital Impact"
      description="We bridge the gap between creative storytelling and hard-hitting data analytics. Our methodology ensures that every post, every campaign, and every interaction serves a strategic purpose."
      metrics={[
        {
          value: "500+",
          title: "Campaigns Launched",
        },
        {
          value: "150M+",
          title: "Total Reach",
        },
        {
          value: "4.8",
          title: "Avg. Client ROI",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-creative-team-brainstorming-in-a-brigh-1774783599791-d1bc9968.png?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Social Strategy",
          description: "Holistic planning designed for long-term brand authority.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-creative-team-brainstorming-in-a-brigh-1774783599791-d1bc9968.png?_wi=2",
          imageAlt: "Strategy icon",
        },
        {
          id: 2,
          title: "Content Production",
          description: "High-fidelity visual assets that define industry trends.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-creative-team-brainstorming-in-a-brigh-1774783599791-d1bc9968.png?_wi=3",
          imageAlt: "Production icon",
        },
        {
          id: 3,
          title: "Growth Analytics",
          description: "Real-time insights converted into actionable performance.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-creative-team-brainstorming-in-a-brigh-1774783599791-d1bc9968.png?_wi=4",
          imageAlt: "Analytics icon",
        },
      ]}
      title="Comprehensive Growth Suites"
      description="Our premium services provide the strategic infrastructure for your brand's digital evolution."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Game Changer",
          quote: "The most professional agency we have ever worked with. Truly elite strategy.",
          name: "Sarah Johnson",
          role: "CEO",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-professional-portrait-of-a-tech-compan-1774783598745-81e42732.png?_wi=1",
        },
        {
          id: "2",
          title: "Exceptional Results",
          quote: "Their content production quality is simply unmatched in the industry.",
          name: "Michael Chen",
          role: "CTO",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-professional-portrait-of-a-marketing-d-1774783599804-925d26c5.png",
        },
        {
          id: "3",
          title: "Strategic Growth",
          quote: "A data-driven approach that actually produces ROI at scale.",
          name: "Emily Rodriguez",
          role: "Marketing Director",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-professional-portrait-of-a-digital-str-1774783598888-efbac724.png",
        },
        {
          id: "4",
          title: "Expert Team",
          quote: "Seamless execution and incredible attention to detail.",
          name: "David Kim",
          role: "Product Manager",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-professional-portrait-of-a-brand-desig-1774783601013-e0c88685.png",
        },
        {
          id: "5",
          title: "Transformative Partnership",
          quote: "Working with the AgencyCore team transformed our digital presence overnight.",
          name: "Jessica Lee",
          role: "VP of Growth",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-professional-portrait-of-a-tech-compan-1774783598745-81e42732.png?_wi=2",
        },
      ]}
      title="The Premium Standard"
      description="See why top-tier brands trust our social expertise."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          tag: "Core",
          price: "$5,000",
          period: "/mo",
          description: "Essential growth framework for new brands.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes:",
          features: [
            "Daily Posting",
            "Growth Analytics",
            "Basic Content",
          ],
        },
        {
          id: "p2",
          tag: "Pro",
          price: "$12,000",
          period: "/mo",
          description: "Full-stack management for scaling businesses.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes:",
          features: [
            "Full Management",
            "Premium Content",
            "Strategic Planning",
            "24/7 Support",
          ],
        },
        {
          id: "p3",
          tag: "Elite",
          price: "$25,000",
          period: "/mo",
          description: "The elite standard for enterprise dominance.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes:",
          features: [
            "Global Strategy",
            "Full Video Unit",
            "Priority Support",
            "Data Science",
          ],
        },
      ]}
      title="Premium Engagement Plans"
      description="Customized growth packages designed for elite performance."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get Started"
      title="Start Your Evolution"
      description="Connect with our strategy team today to discuss your vision."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcLEUHOYQdaz02JYGnYzIXYGyg/a-minimalist-high-tech-desk-setup-for-cr-1774783599603-694a2bec.png"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AgencyCore"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
