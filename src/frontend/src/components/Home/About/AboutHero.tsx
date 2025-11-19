import {
    Box,
    Heading,
    Text,
    Container,
    useColorModeValue,
    VStack
} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";


export const AboutHero = () => {
    const {getTranslation} = useTranslationHelper();
    const textLight = useColorModeValue('gray.300', 'gray.300');
    const accentColor = useColorModeValue('blue.400', 'blue.300');

    return (
        <Box
            bg="gray.800"
            textAlign="center"
            py={{base: 12, md: 20}}
            position="relative"
            overflow="hidden"
        >
            {/* Optional decorative elements */}
            <Box
                position="absolute"
                top="-50px"
                right="-50px"
                w="200px"
                h="200px"
                borderRadius="full"
                bg={accentColor}
                opacity="0.1"
                filter="blur(40px)"
            />

            <Container maxW="container.lg">
                <VStack spacing={6}>
                    <Text
                        color={accentColor}
                        fontSize={{base: 'md', md: 'lg'}}
                        fontWeight="semibold"
                        letterSpacing="wide"
                        textTransform="uppercase"
                    >
                        {getTranslation("about.hero.subtitle") || "About CzechFabric"}
                    </Text>

                    <Heading
                        as="h1"
                        color="white"
                        fontSize={{base: '3xl', sm: '4xl', md: '5xl', lg: '6xl'}}
                        fontWeight="bold"
                        lineHeight="1.1"
                        maxW="3xl"
                        mx="auto"
                    >
                        {getTranslation("about.hero.title") ||
                            "Building the intelligent layer for Czech public services"}
                    </Heading>

                    <Text
                        color={textLight}
                        fontSize={{base: 'lg', md: 'xl'}}
                        maxW="2xl"
                        mx="auto"
                        opacity="0.9"
                    >
                        {getTranslation("about.hero.description") ||
                            "CzechFabric unifies fragmented Czech APIs into one context-aware foundation for AI assistants, apps, and workflows."}
                    </Text>
                </VStack>
            </Container>
        </Box>
    );
};

export default AboutHero;