"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Le Phare d'Oran"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="The Essence of Oran’s Sea"
      description="Experience fresh, Mediterranean-inspired seafood delicacies, caught daily and prepared with local tradition in the heart of Oran."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/vegetable-salad-with-fried-shrimps_140725-44339.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/seafood-crab-salad-with-fresh-parmesan-crackers-greenery-inside-white-plate_114579-1799.jpg",
          alt: "Guest enjoying a meal",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chicken-breast-with-melted-creamy-dressing-red-sauce-top-vegetable-salad-green-plate_114579-2973.jpg",
          alt: "Happy diner at table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fish-with-onion_1157-23.jpg",
          alt: "Professional atmosphere",
        },
        {
          src: "http://img.b2bpic.net/free-photo/seafood-mussels-salad-with-galetta-white-plate_114579-2359.jpg",
          alt: "Satisfied customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-cup_23-2149005452.jpg",
          alt: "Delighted guest",
        },
      ]}
      avatarText="Join 15K+ happy guests"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="A Legacy of Freshness"
      description="For over 20 years, Le Phare d'Oran has been the home of authentic Algerian seafood. From the Mediterranean waters straight to your plate."
      metrics={[
        {
          value: "20+",
          title: "Years Serving",
        },
        {
          value: "15K+",
          title: "Happy Guests",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-fish-with-solt-human-hand-white-plate_176474-3073.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        {
          title: "Fresh Appetizers",
          description: "Crispy calamari, spicy octopus, and chilled oyster platters.",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-plate-snacks-foamy-beer-marble-surface_114579-54970.jpg",
        },
        {
          title: "Signature Stews",
          description: "Authentic Algerian fish stews simmered with herbs.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-dish-made-oyster-delicacies_23-2150320494.jpg",
        },
        {
          title: "Grilled Selection",
          description: "Whole sea bream grilled with organic olive oil.",
          imageSrc: "http://img.b2bpic.net/free-photo/roasted-fish-vegetable-freshness-lunch_1203-5799.jpg",
        },
      ]}
      title="Mediterranean Flavors"
      description="Discover our signature dishes prepared by master chefs."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      textboxLayout="split"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Grilled Prawns",
          price: "1,800 DZD",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/boiled-shrimps-with-red-pepper-lemon_140725-1087.jpg",
        },
        {
          id: "2",
          name: "Stuffed Lobster",
          price: "4,500 DZD",
          variant: "Signature",
          imageSrc: "http://img.b2bpic.net/free-photo/salmon-fish-fillet-grilled-steak_74190-44.jpg",
        },
        {
          id: "3",
          name: "Baked Sea Bass",
          price: "2,200 DZD",
          variant: "Popular",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-grilled-shrimp-skewers-with-carrots-tomato-herbs-sauce-stand_141793-14315.jpg",
        },
        {
          id: "4",
          name: "Mixed Platter",
          price: "3,000 DZD",
          variant: "Family",
          imageSrc: "http://img.b2bpic.net/free-photo/japanese-traditional-salad-with-pieces-medium-rare-grilled-ahi-tuna-sesame-with-fresh-vegetable-salad-plate_2829-18389.jpg",
        },
        {
          id: "5",
          name: "Tuna Steak",
          price: "2,100 DZD",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/plate-with-shrimp-skewers_23-2148632601.jpg",
        },
        {
          id: "6",
          name: "Fish Fillet",
          price: "1,500 DZD",
          variant: "Light",
          imageSrc: "http://img.b2bpic.net/free-photo/bass-fish-dish-assortment_23-2148950218.jpg",
        },
      ]}
      title="Our Daily Catch"
      description="Premium selections available daily for our guests."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Wonderful Evening",
          quote: "The freshest fish I've tasted in Oran. Absolutely recommended.",
          name: "Sarah Mansouri",
          role: "Food Critic",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-shy-young-asian-woman-standing-front-cafe-entrance-touching-her-neck_1258-199358.jpg",
        },
        {
          id: "2",
          title: "Authentic Cuisine",
          quote: "A perfect blend of tradition and high-quality ingredients.",
          name: "Karim Bouzidi",
          role: "Traveler",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-table-near-elderly-people_23-2147947984.jpg",
        },
        {
          id: "3",
          title: "Great Atmosphere",
          quote: "Lovely place with sea views. Perfect for special dinners.",
          name: "Fatima Ben",
          role: "Local Guest",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinking-lemonade-from-glass-kitchen_1303-24193.jpg",
        },
        {
          id: "4",
          title: "Amazing Seafood",
          quote: "High quality service and delicious grilled fish platter.",
          name: "Amine Said",
          role: "Business Guest",
          imageSrc: "http://img.b2bpic.net/free-photo/view-assortment-seafood-with-other-garnish-ingredients_52683-107827.jpg",
        },
        {
          id: "5",
          title: "Five Stars",
          quote: "Le Phare d'Oran never disappoints. Best restaurant in the city.",
          name: "Lila Merzouk",
          role: "Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-hispanic-woman-standing-yellow-background-smiling-positive-doing-ok-sign-with-hand-fingers-successful-expression_839833-32513.jpg",
        },
      ]}
      title="Guest Stories"
      description="What our guests say about their experience in Oran."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "120+",
          title: "Daily Guests",
          description: "Welcoming seafood lovers every single day.",
          icon: Users,
        },
        {
          id: "m2",
          value: "50+",
          title: "Fresh Recipes",
          description: "Carefully crafted traditional and modern dishes.",
          icon: Award,
        },
        {
          id: "m3",
          value: "10",
          title: "Awards Won",
          description: "Recognized for culinary excellence in Algeria.",
          icon: Award,
        },
      ]}
      title="Culinary Excellence"
      description="Our numbers reflect our commitment to local seafood quality."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Oran Tourism Board",
        "Mediteranean Seafood Guide",
        "Algerian Cuisine Review",
        "Le Gourmet Society",
        "Coastal Dining Council",
        "Oran Harbor Authority",
        "Quality Seafood Association",
      ]}
      title="Trusted by Experts"
      description="Our work is recognized by local councils and culinary groups."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you need a reservation?",
          content: "Yes, we recommend booking in advance, especially during the weekend.",
        },
        {
          id: "f2",
          title: "Is the seafood fresh?",
          content: "Our catch is sourced daily from the Oran coastline.",
        },
        {
          id: "f3",
          title: "Do you have vegetarian options?",
          content: "We offer a selection of vegetable sides and salads.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about dining with us."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Book Your Table"
      description="Reserve your spot at Le Phare d'Oran today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "date",
          type: "date",
          placeholder: "Date",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Notes or special requests",
        rows: 4,
        required: false,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/delicious-gulas-dish-arrangement_23-2149072603.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Le Phare d'Oran"
      columns={[
        {
          title: "General",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
