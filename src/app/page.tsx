"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Lightbulb } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="circleGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Chi siamo",
          id: "about",
        },
        {
          name: "Contatti",
          id: "contact",
        },
        {
          name: "Dove siamo",
          id: "faq",
        },
      ]}
      brandName="Nuova Luce s.r.l."
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "radial-gradient",
      }}
      title="Nuova Luce s.r.l."
      description="Lampade e oggetti per ambienti da vivere. Nel tempo."
      buttons={[
        {
          text: "Contattaci",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-young-young-woman-sitting-modern-cafe_171337-17121.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Chi siamo"
      title="Un'esperienza raffinata"
      description="Nuova Luce nasce dalla passione per l'illuminazione che definisce gli spazi. Ogni nostro pezzo è scelto per durare nel tempo, unendo design italiano e funzionalità senza tempo."
      subdescription="Siamo orgogliosi di offrire un servizio personalizzato per illuminare la vostra casa con stile ed eleganza."
      icon={Lightbulb}
      imageSrc="http://img.b2bpic.net/free-photo/isometric-view-3d-rendering-neon-city_23-2150900957.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "loc",
          title: "Indirizzo",
          content: "Via di Porta Castello 30/31 – 00193 Roma",
        },
        {
          id: "time",
          title: "Orari",
          content: "Lunedì–Sabato: 10:30–13:30 / 16:30–19:00",
        },
        {
          id: "map",
          title: "Indicazioni",
          content: "Dalla Metro Ottaviano (linea A), camminare verso Castel Sant'Angelo. Il negozio si trova in posizione centrale e accessibile.",
        },
      ]}
      sideTitle="Come arrivare"
      sideDescription="Ci troviamo nel cuore di Roma, a pochi passi da Castel Sant'Angelo. Dalla fermata Metro A Ottaviano, una breve e piacevole passeggiata vi porterà nel nostro showroom."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Partner e Design"
      description="Collaboriamo con i migliori brand del panorama del design italiano per offrire selezioni esclusive."
      names={[
        "Flos",
        "Artemide",
        "FontanaArte",
        "Foscarini",
        "Oluce",
      ]}
      tag="Eccellenza"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contatti"
      title="Siamo a vostra disposizione"
      description="Per informazioni o richieste personalizzate, contattate Gianluca Tosto. Siamo lieti di assistervi nella scelta della luce perfetta."
      buttons={[
        {
          text: "Chiama: 06 6867526",
          href: "tel:+39066867526",
        },
        {
          text: "Invia email",
          href: "mailto:info.nuovaluce@gmail.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Nuova Luce s.r.l."
      copyrightText="© 2025 Nuova Luce s.r.l. | Tutti i diritti riservati."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
