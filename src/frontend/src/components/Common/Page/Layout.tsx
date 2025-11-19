// src/components/Layout.tsx
import {Flex, Box} from "@chakra-ui/react";
import Navbar from "../../Home/Navbar";
import Footer from "../../Home/Footer";


interface LayoutProps {
  children: React.ReactNode;
  activeLink?: 'home' | 'about' | 'why' | 'promo' | 'playground' | 'contact' | 'privacy' | 'terms';
}

export const Layout = ({ children, activeLink }: LayoutProps) => (
  <Flex direction="column" minHeight="100vh">
    <Navbar activeLink={activeLink} />
    <Box flex="1" width="100%">
      {children}
    </Box>
    <Footer />
  </Flex>
);