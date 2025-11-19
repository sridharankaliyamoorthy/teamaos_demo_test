// src/pages/LandingPage/index.tsx
import {Box} from "@chakra-ui/react";
import Navbar from "../Navbar.tsx";

import FeaturesSection from "./FeaturesSection";
import WhySection from "./WhySection";
import SDKSection from "./FaqSection.tsx";
import CTASection from "../CTASection.tsx";
import Footer from "../Footer.tsx";
import PromoVideoSection from "../PromoVideoSection.tsx";
import Hero from "./HeroSection.tsx";
import PartnersSection from "../PartnersSection.tsx";
import DynamicAnnouncementBanner from "../DynamicAnnouncementBanner.tsx";

const LandingPage = () => {
    return (
        <Box bg="gray.50">
            <Navbar/>

            <Box id="hero">
                <Hero/>
            </Box>
            <DynamicAnnouncementBanner
                announcements={[
                    {
                        id: "chatgpt-launch-v2",
                        translationKey: "announcement.chatgpt_launch",
                        link: "https://chat.openai.com/gpts"
                    },
                    {
                        id: "expanded-transport-v2",
                        translationKey: "announcement.new_regions",
                        link: "https://czechfabric.cz"
                    }
                ]}
                rotateInterval={10000}
                redisplayAfterDays={5}
            />

            <Box id="promo">
                <PromoVideoSection/>
            </Box>
            {/**/}
            <Box id="features">
                <FeaturesSection/>
            </Box>
            {/**/}
            <Box id="why">
                <WhySection/>
            </Box>
            {/**/}
            <Box id="sdk">
                <SDKSection/>
            </Box>

            <Box id="cta">
                <CTASection/>
            </Box>
            <Box id="partners">
                <PartnersSection/>
            </Box>

            <Footer/>
        </Box>

    );
};

export default LandingPage;
