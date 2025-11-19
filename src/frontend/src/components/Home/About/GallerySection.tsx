import {
    Box,
    Heading,
    Image,
    Text,
    SimpleGrid,
    Container,
    VStack,
    useColorModeValue
} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";


const GallerySection = () => {
    const {getTranslation} = useTranslationHelper();
    const accentColor = useColorModeValue('blue.400', 'blue.300');
    const textSecondary = useColorModeValue('gray.600', 'gray.400');

    return (
        <Box py={0}>
            <Container maxW="container.lg">
                <SimpleGrid
                    columns={{base: 1, md: 2, lg: 3}}
                    gap={{base: 4, md: 6}}
                    mb={{base: 12, md: 16}}
                >
                    <Box borderRadius="lg" overflow="hidden" boxShadow="lg">
                        <Image
                            src="/assets/images/gallery/mcp-1.png"
                            alt={getTranslation("gallery.image1.alt") || "MCP Tool Panel"}
                            width="100%"
                            height="auto"
                            objectFit="cover"
                            transition="transform 0.3s ease"
                            _hover={{transform: 'scale(1.02)'}}
                        />
                    </Box>
                    <Box borderRadius="lg" overflow="hidden" boxShadow="lg">
                        <Image
                            src="/assets/images/gallery/mcp-2.png"
                            alt={getTranslation("gallery.image2.alt") || "MCP Tool Panel"}
                            width="100%"
                            height="auto"
                            objectFit="cover"
                            transition="transform 0.3s ease"
                            _hover={{transform: 'scale(1.02)'}}
                        />
                    </Box>
                    <Box borderRadius="lg" overflow="hidden" boxShadow="lg">
                        <Image
                            src="/assets/images/gallery/mcp-3.png"
                            alt={getTranslation("gallery.image3.alt") || "Karlovo Namesti arrivals"}
                            width="100%"
                            height="auto"
                            objectFit="cover"
                            transition="transform 0.3s ease"
                            _hover={{transform: 'scale(1.02)'}}
                        />
                    </Box>
                    <Box borderRadius="lg" overflow="hidden" boxShadow="lg">
                        <Image
                            src="/assets/images/gallery/mcp-4.png"
                            alt={getTranslation("gallery.image4.alt") || "Multilingual transport query"}
                            width="100%"
                            height="auto"
                            objectFit="cover"
                            transition="transform 0.3s ease"
                            _hover={{transform: 'scale(1.02)'}}
                        />
                    </Box>
                    <Box borderRadius="lg" overflow="hidden" boxShadow="lg">
                        <Image
                            src="/assets/images/gallery/mcp-5.png"
                            alt={getTranslation("gallery.image5.alt") || "Fallback and error handling"}
                            width="100%"
                            height="auto"
                            objectFit="cover"
                            transition="transform 0.3s ease"
                            _hover={{transform: 'scale(1.02)'}}
                        />
                    </Box>
                </SimpleGrid>

                <VStack
                    spacing={6}
                    align="start"
                    px={{base: 4, md: 8, lg: 16}}
                    py={{base: 12, md: 16}}
                    textAlign={{base: 'center', md: 'left'}}
                >
                    <Text
                        fontSize="xl"
                        fontWeight="semibold"
                        color={accentColor}
                        letterSpacing="wide"
                    >
                        {getTranslation("about.story.subtitle") || "Our Story"}
                    </Text>

                    <Heading
                        as="h2"
                        fontSize={{base: '3xl', md: '4xl', lg: '5xl'}}
                        lineHeight="1.1"
                        fontWeight="bold"
                    >
                        {getTranslation("about.story.title") ||
                            "From fragmented data to unified intelligence: the CzechFabric journey"}
                    </Heading>

                    <VStack spacing={4} align="start">
                        <Text fontSize="lg" color={textSecondary}>
                            {getTranslation("about.story.paragraph1") ||
                                "CzechFabric was born from a simple but powerful question: what if every Czech service—from metro schedules to medical registries—could speak one intelligent language? We built the Model Context Protocol (MCP) to bridge the gap between fragmented APIs and modern AI assistants."}
                        </Text>
                        <Text fontSize="lg" color={textSecondary}>
                            {getTranslation("about.story.paragraph2") ||
                                "Today, CzechFabric serves as the connective tissue of the nation's digital ecosystem, enabling LLMs, apps, and automations to tap into public infrastructure through a unified, privacy-first context layer."}
                        </Text>
                    </VStack>
                </VStack>
            </Container>
        </Box>
    );
};

export default GallerySection;