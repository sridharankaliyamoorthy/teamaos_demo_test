import {Box, Heading, Text, SimpleGrid, Container, useColorModeValue, VStack} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";

const ReadinessSection = () => {
    const {getTranslation} = useTranslationHelper();
    const textLight = useColorModeValue('gray.300', 'gray.300');
    const accentColor = useColorModeValue('blue.400', 'blue.300');

    return (
        <Box bg="gray.800" py={16}>
            <Container maxW="container.lg">
                <VStack spacing={6} mb={12} textAlign="center">
                    <Text
                        color={accentColor}
                        fontSize="xl"
                        fontWeight="semibold"
                        letterSpacing="wide"
                    >
                        {getTranslation("readiness.subtitle") || "Where We Stand"}
                    </Text>
                    <Heading
                        as="h2"
                        color="white"
                        fontSize={{base: '3xl', md: '4xl', lg: '5xl'}}
                        lineHeight="1.1"
                        maxW="3xl"
                    >
                        {getTranslation("readiness.title") ||
                            "CzechFabric is ready to unify Czechia's digital future — one API at a time"}
                    </Heading>
                </VStack>

                <SimpleGrid columns={{base: 1, md: 3}} gap={6}>
                    {[1, 2, 3].map((item) => (
                        <Box
                            key={item}
                            p={6}
                            border="1px"
                            borderColor="green.500"
                            borderRadius="xl"
                            height="100%"
                            bg="rgba(72, 187, 120, 0.05)"
                            transition="all 0.3s"
                            _hover={{transform: 'translateY(-4px)', boxShadow: 'lg'}}
                        >
                            <Heading as="h3" color="green.500" fontSize="4xl" mb={4}>
                                {getTranslation(`readiness.item${item}.stat`) ||
                                    (item === 1 ? "15+" : item === 2 ? "3 SDKs" : "🚆 MVP")}
                            </Heading>
                            <Text color={textLight} fontSize="lg" fontWeight="medium" mb={2}>
                                {getTranslation(`readiness.item${item}.title`) ||
                                    (item === 1 ? "Public APIs Mapped" :
                                        item === 2 ? "Built for Dev Speed" : "Launching Soon")}
                            </Text>
                            <Text color={textLight} fontSize="md">
                                {getTranslation(`readiness.item${item}.description`) ||
                                    (item === 1 ? "From PID and IDS to eHealth and data mailboxes" :
                                        item === 2 ? "FastMCP, Python, and JavaScript—ready to plug into any assistant" :
                                            "Featuring our first Transport Assistant powered by real-time data")}
                            </Text>
                        </Box>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
};

export default ReadinessSection;