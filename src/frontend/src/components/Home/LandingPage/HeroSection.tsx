
import {Box, Flex, Heading, Text, Button, Image, Stack, useColorModeValue} from '@chakra-ui/react';
import {motion} from 'framer-motion';
import {Link} from '@tanstack/react-router';
import {useTranslationHelper} from '../../../utils/translationHelper.ts';
import PartnerCarousel from "./PartnerCarousel.tsx";

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);

const Hero = () => {
    const {getTranslation} = useTranslationHelper();
    const textWhite = useColorModeValue('white', 'white');
    const textLight = useColorModeValue('gray.300', 'gray.300');

    return (
        <Box bg="gray.800" pt={24} pb={16} position="relative" overflow="hidden">
            <Image
                src="/assets/images/hero/hero-bg.png"
                alt=""
                position="absolute"
                right={0}
                top={0}
                height="100%"
                zIndex={0}
            />

            <Box maxW="container.lg" mx="auto" px={4} position="relative" zIndex={1}>
                <Flex direction={{base: 'column', lg: 'row'}} align="center" py={{lg: 16, base: 8}}>
                    <Box flex={1} textAlign={{base: 'center', lg: 'left'}} mb={{base: 10, lg: 0}}>
                        <MotionHeading
                            as="h1"
                            fontSize={{base: '4xl', md: '5xl', lg: '6xl'}}
                            color={textWhite}
                            mb={4}
                            initial={{opacity: 0, y: -20}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 0.8}}
                        >
                            {getTranslation("hero_title") || "AI-Ready APIs for Czech Transport, Government & Beyond"}
                        </MotionHeading>

                        <MotionText
                            fontSize="xl"
                            color={textLight}
                            mb={8}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            transition={{delay: 0.4, duration: 0.8}}
                        >
                            {getTranslation("hero_subtitle") ||
                                "CzechFabric transforms fragmented public services like PID, i.e open government data into a unified, intelligent API layer designed for assistants, apps, and automated workflows."}
                        </MotionText>

                        <Stack
                            direction={{base: 'column', sm: 'row'}}
                            spacing={4}
                            justify={{base: 'center', lg: 'flex-start'}}
                            wrap="wrap"
                        >
                            <Button
                                as={Link}
                                to="/auth/signup"
                                colorScheme="green"
                                color="black"
                                size="lg"
                            >
                                {getTranslation("hero_get_started") || "Try It Now"}
                            </Button>
                            <Button
                                as={Link}
                                to="/pages/about"
                                variant="outline"
                                color={textWhite}
                                size="lg"
                            >
                                {getTranslation("hero_learn_more") || "See Features"}
                            </Button>
                        </Stack>
                    </Box>

                    <MotionBox
                        flex={1}
                        textAlign="center"
                        mt={{base: 10, lg: 0}}
                        initial={{opacity: 0, scale: 0.95}}
                        whileInView={{opacity: 1, scale: 1}}
                        transition={{duration: 1.1}}
                        viewport={{once: true}}
                    >
                        <Image
                            src="/assets/images/hero/hero-graphics.png"
                            alt="Hero illustration showing AI + Czech APIs"
                            maxW="100%"
                        />
                    </MotionBox>
                </Flex>

                <PartnerCarousel/>
            </Box>
        </Box>
    );
};

export default Hero;