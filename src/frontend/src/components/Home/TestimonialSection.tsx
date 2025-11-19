// src/pages/LandingPage/TestimonialSection.tsx
import {
    Box,
    Container,
    Heading,
    Text,
    SimpleGrid,
    Avatar,
    VStack,
} from "@chakra-ui/react";
import {motion} from "framer-motion";
import {useTranslationHelper} from "../../utils/translationHelper";

const testimonials = [
    {
        name: "UrbanTech, Prague",
        text: "Using CzechFabric tools cut our integration time in half.",
        avatar: "/assets/images/testimonial1.png",
    },
    {
        name: "SmartTransit",
        text: "We built voice-based transport assistants in days, not weeks.",
        avatar: "/assets/images/testimonial2.png",
    },
    {
        name: "NextGen AI",
        text: "Their tools are plug-and-play and developer-first. Brilliant work!",
        avatar: "/assets/images/testimonial3.png",
    },
];

const MotionBox = motion(Box);

const TestimonialSection = () => {
    const {getTranslation} = useTranslationHelper();

    return (
        <Box py={20} bg="white">
            <Container maxW="6xl" textAlign="center">
                <Heading mb={12}>
                    {getTranslation("testimonials_title") || "What Early Users Say"}
                </Heading>

                <SimpleGrid columns={{base: 1, md: 3}} spacing={8}>
                    {testimonials.map((t, index) => (
                        <MotionBox
                            key={index}
                            p={6}
                            borderWidth="1px"
                            borderRadius="xl"
                            shadow="md"
                            whileHover={{scale: 1.03}}
                            initial={{opacity: 0, y: 30}}
                            whileInView={{opacity: 1, y: 0}}
                            transition={{duration: 0.4, delay: index * 0.1}}
                            viewport={{once: true}}
                        >
                            <VStack spacing={4}>
                                <Avatar size="lg" src={t.avatar} name={t.name}/>
                                <Text fontSize="md" fontStyle="italic">
                                    “{t.text}”
                                </Text>
                                <Text fontWeight="bold" fontSize="sm" color="gray.600">
                                    {t.name}
                                </Text>
                            </VStack>
                        </MotionBox>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
};

export default TestimonialSection;
