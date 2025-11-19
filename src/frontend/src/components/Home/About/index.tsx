import { Box } from '@chakra-ui/react';
import AboutHero from "./AboutHero.tsx";

import ReadinessSection from "./ReadinessSection.tsx";
import PromoSection from "./PromoSection.tsx";
import ValuesSection from "./ValuesSection.tsx";
import CtaSection from "../CTASection.tsx";
import Footer from "../Footer.tsx";
import Navbar from "../Navbar.tsx";
import GallerySection from "./GallerySection.tsx";


export const About = () => {
  return (
    <Box>
      <Navbar activeLink="about"/>
      <AboutHero />
      <GallerySection />
      <ReadinessSection />
      <PromoSection />
      <ValuesSection />
      <CtaSection />
      <Footer />
    </Box>
  );
};