import {
    Box,
    Heading,
    Text,
    Container,
    useColorModeValue,
    Image,
    VStack,
    Link,
    Flex,
    Button,
    SimpleGrid,
    Center
} from '@chakra-ui/react';

interface Partner {
    name: string;
    logo: string;
    description: string;
    url: string;
}

export const PartnersSection = () => {
    const textWhite = useColorModeValue('white', 'white');
    const textLight = useColorModeValue('gray.300', 'gray.300');
    const cardBg = useColorModeValue('white', 'gray.700');
    const cardBorder = useColorModeValue('gray.200', 'gray.600');

    const partners: Partner[] = [
        {
            name: 'Golemio',
            logo: '/assets/images/partners/golemio-logo.svg',
            description: 'Strategic partner for national digital infrastructure projects',
            url: 'https://golemio.cz'
        },
        {
            name: 'PID',
            logo: '/assets/images/partners/pid-logo.svg',
            description: 'Collaborating on smart city initiatives and public service APIs',
            url: 'https://pid.cz'
        }
    ];

    return (
        <Box bg="gray.900" py={16} id="partners">
            <Container maxW="container.lg">
                <VStack spacing={8} textAlign="center" mb={12}>
                    <Heading as="h2" fontSize={{base: '3xl', md: '4xl'}} color={textWhite}>
                        Our Strategic Partners
                    </Heading>
                    <Text fontSize="xl" color={textLight} maxW="2xl">
                        CzechFabric collaborates with leading government, academic, and technology organizations
                        to build the future of public service infrastructure.
                    </Text>
                </VStack>

                <Center>
                    <SimpleGrid
                        columns={{
                            base: 1,
                            md: partners.length >= 2 ? 2 : 1,
                            lg: partners.length >= 4 ? 4 : partners.length >= 2 ? 2 : 1
                        }}
                        spacing={8}
                        maxW="container.lg"
                        width="100%"
                    >
                        {partners.map((partner) => (
                            <Box
                                key={partner.name}
                                minW={{base: "100%", md: "300px"}} // Set minimum width
                                maxW={{base: "100%", md: "350px"}} // Set maximum width
                                mx="auto" // Center the box horizontally
                            >
                                <Link
                                    href={partner.url}
                                    isExternal
                                    _hover={{textDecoration: 'none'}}
                                    display="block"
                                    height="100%"
                                >
                                    <Box
                                        bg={cardBg}
                                        p={6}
                                        borderRadius="lg"
                                        borderWidth="1px"
                                        borderColor={cardBorder}
                                        height="100%"
                                        transition="all 0.2s"
                                        _hover={{
                                            transform: 'translateY(-4px)',
                                            boxShadow: 'lg'
                                        }}
                                        display="flex"
                                        flexDirection="column"
                                    >
                                        <Flex direction="column" align="center" flex="1">
                                            <Box mb={6} height="80px" display="flex" alignItems="center">
                                                <Image
                                                    src={partner.logo}
                                                    alt={partner.name}
                                                    maxH="80px"
                                                    maxW="160px"
                                                    objectFit="contain"
                                                    filter="grayscale(100%) contrast(50%)"
                                                    _hover={{
                                                        filter: 'none'
                                                    }}
                                                    transition="filter 0.3s ease"
                                                />
                                            </Box>
                                            <VStack spacing={3} textAlign="center" mt="auto">
                                                <Heading as="h3" fontSize="xl"
                                                         color={useColorModeValue('gray.800', 'white')}>
                                                    {partner.name}
                                                </Heading>
                                                <Text color={useColorModeValue('gray.600', 'gray.300')}>
                                                    {partner.description}
                                                </Text>
                                            </VStack>
                                        </Flex>
                                    </Box>
                                </Link>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Center>

                <Box textAlign="center" mt={16}>
                    <Text color={textLight} mb={6}>
                        Interested in becoming a partner?
                    </Text>
                    <Button
                        as="a"
                        href="/pages/contact"
                        colorScheme="blue"
                        size="lg"
                    >
                        Contact Our Partnership Team
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default PartnersSection;