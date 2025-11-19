import {Box, Heading, Text, Button, Container, useColorModeValue, VStack} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";


const PromoSection = () => {
    const {getTranslation} = useTranslationHelper();
    const bgGradient = useColorModeValue(
        'linear(to-b, gray.800, gray.900)',
        'linear(to-b, gray.800, gray.900)'
    );
    const accentColor = useColorModeValue('blue.400', 'blue.300');

    return (
        <Box py={16}>
            <Container maxW="container.lg">
                <Box
                    bgGradient={bgGradient}
                    borderRadius="xl"
                    overflow="hidden"
                    position="relative"
                    boxShadow="2xl"
                >
                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bgImage="url('/assets/images/promo/promo-bg.png')"
                        bgSize="cover"
                        opacity={0.1}
                    />

                    <VStack
                        position="relative"
                        zIndex={1}
                        px={{base: 6, md: 12}}
                        py={{base: 12, md: 16}}
                        spacing={6}
                        textAlign="center"
                    >
                        <Heading
                            as="h2"
                            color="white"
                            fontSize={{base: '3xl', md: '4xl', lg: '5xl'}}
                            lineHeight="1.1"
                        >
                            {getTranslation("promo.title") || "Build Smarter Czech Apps"}
                        </Heading>
                        <Text
                            color="gray.300"
                            fontSize={{base: 'lg', md: 'xl'}}
                            maxW="3xl"
                            opacity={0.9}
                        >
                            {getTranslation("promo.description") ||
                                "From metro departures to national identity verification, CzechFabric turns Czech APIs into one secure, AI ready interface ready for assistants, apps, and civic innovations."}
                        </Text>
                        <Button
                            as="a"
                            href="#cta"
                            colorScheme="blue"
                            size="lg"
                            px={8}
                            mt={4}
                            _hover={{transform: 'translateY(-2px)'}}
                            transition="all 0.2s"
                        >
                            {getTranslation("promo.cta") || "Try the API for Free"}
                        </Button>
                    </VStack>
                </Box>
            </Container>
        </Box>
    );
};

export default PromoSection;