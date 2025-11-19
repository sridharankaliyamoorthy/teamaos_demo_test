// src/pages/LandingPage/PromoVideoSection.tsx
import {Box, Container, Heading} from "@chakra-ui/react";
import {motion} from "framer-motion";
import {useTranslationHelper} from "../../utils/translationHelper";

const MotionBox = motion(Box);

const PromoVideoSection = () => {
    const {getTranslation} = useTranslationHelper();

    return (
        <Box py={20} bg="gray.50">
            <Container maxW="4xl" textAlign="center">
                <motion.div
                    initial={{opacity: 0, y: 30}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.6}}
                    viewport={{once: true}}
                >
                    <Heading mb={6}>
                        {getTranslation("promo_video_title") || "Watch CzechFabric in Action"}
                    </Heading>
                </motion.div>

                <MotionBox
                    as="iframe"
                    width="100%"
                    height="360"
                    src="https://www.youtube.com/embed/4OJlqlTlZlY"
                    title="CzechFabric Demo Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    borderRadius="lg"
                    border="none"
                    initial={{opacity: 0, scale: 0.95}}
                    whileInView={{opacity: 1, scale: 1}}
                    transition={{duration: 0.8}}
                    viewport={{once: true}}
                />
            </Container>
        </Box>
    );
};

export default PromoVideoSection;
