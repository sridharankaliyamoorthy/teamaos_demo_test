import {Box, Heading, Text, Image, SimpleGrid, Container, useColorModeValue, VStack} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";

const ValuesSection = () => {
    const {getTranslation} = useTranslationHelper();
    const textLight = useColorModeValue('gray.300', 'gray.300');
    const accentColor = useColorModeValue('blue.400', 'blue.300');

    return (
        <Box bg="gray.800" py={16}>
            <Container maxW="container.lg">
                <VStack spacing={6} align="start" px={{base: 4, md: 8, lg: 16}}>
                    <Text
                        color={accentColor}
                        fontSize="xl"
                        fontWeight="semibold"
                        letterSpacing="wide"
                    >
                        {getTranslation("values.subtitle") || "Our Values"}
                    </Text>
                    <Heading
                        as="h2"
                        color="white"
                        fontSize={{base: '3xl', md: '4xl', lg: '5xl'}}
                        lineHeight="1.1"
                    >
                        {getTranslation("values.title") || "What Drives CzechFabric"}
                    </Heading>
                    <Text color={textLight} fontSize="lg" maxW="3xl" opacity={0.9}>
                        {getTranslation("values.intro") ||
                            "We believe in building infrastructure that empowers people, respects privacy, and fuels innovation. CzechFabric is not just a platform, it's a commitment to a more intelligent and open digital society."}
                    </Text>

                    <VStack spacing={12} mt={12} width="full">
                        {[1, 2, 3].map((item) => (
                            <Box key={item} width="full" _hover={{transform: 'translateX(4px)'}} transition="all 0.3s">
                                <SimpleGrid columns={{base: 1, md: 4}} gap={8} alignItems="center">
                                    <Box>
                                        <Image
                                            src={`/assets/images/values/${item}.png`}
                                            alt={getTranslation(`values.item${item}.alt`) || ""}
                                            borderRadius="lg"
                                        />
                                    </Box>
                                    <Box gridColumn={{md: 'span 3'}}>
                                        <Heading as="h3" color="white" fontSize="2xl" mb={4}>
                                            {getTranslation(`values.item${item}.title`) ||
                                                (item === 1 ? "Privacy First by Default" :
                                                    item === 2 ? "Radical Transparency" :
                                                        "Civic Tech for All")}
                                        </Heading>
                                        <Text color={textLight} fontSize="lg" opacity={0.9}>
                                            {getTranslation(`values.item${item}.description`) ||
                                                (item === 1 ? "We design with GDPR compliance in mind. No tracking, no retention—only respectful, anonymized AI integration that serves the user." :
                                                    item === 2 ? "Every tool, every call, every transformation is inspectable. We believe developers, citizens, and institutions deserve clarity and control." :
                                                        "We build tools not just for engineers, but for educators, journalists, municipalities, and anyone who needs better access to Czech public infrastructure.")}
                                        </Text>
                                    </Box>
                                </SimpleGrid>
                            </Box>
                        ))}
                    </VStack>
                </VStack>
            </Container>
        </Box>
    );
};

export default ValuesSection;