import {
    Box,
    Container,
    Flex,
    Heading,
    Link,
    List,
    ListItem,
    Text,
    useColorModeValue,
    Icon,
    VStack,
    HStack,
    Stack
} from '@chakra-ui/react';
import {FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGithub} from 'react-icons/fa';
import {useTranslationHelper} from "../../utils/translationHelper";
import CookieBanner from "../Common/CookieBanner.tsx";
import {Outlet} from "@tanstack/react-router";

export const Footer = () => {
    const {getTranslation, isTranslationsLoading} = useTranslationHelper();
    const textGray = useColorModeValue('gray.600', 'gray.400');
    const footerBg = useColorModeValue('gray.100', 'gray.800');
    const linkColor = useColorModeValue('gray.700', 'gray.300');
    const accentColor = useColorModeValue('blue.500', 'blue.300');

    if (isTranslationsLoading) return null;

    return (
        <Box
            as="footer"
            bg={footerBg}
            color={linkColor}
            mt="auto"
            width="100%"
        >
            <Container maxW="container.lg" px={{base: 4, md: 6}}>
                <Stack
                    direction={{base: 'column', lg: 'row'}}
                    spacing={8}
                    py={8}
                >
                    {/* About Section */}
                    <Box flex={1} minW={{base: '100%', lg: '200px'}}>
                        <Link href="/" fontSize="xl" fontWeight="bold" _hover={{textDecoration: 'none'}}>
                            Czech Fabric
                        </Link>
                        <Text color={textGray} mt={4}>
                            {getTranslation("footer_about") ||
                                "CzechFabric is the intelligence layer for public services in Czechia. It connects transport, government, and national APIs into one unified, AI ready system."}
                        </Text>
                    </Box>

                    {/* Explore Section */}
                    <Box flex={1} minW={{base: '100%', lg: '150px'}}>
                        <Heading as="h3" size="sm" mb={4}>
                            {getTranslation("footer_explore") || "Explore"}
                        </Heading>
                        <List spacing={2}>
                            {['home', 'about', 'playground', 'privacy', 'terms', 'contact'].map((item) => (
                                <ListItem key={item}>
                                    <Link
                                        href={`/${item === 'home' ? '' : `pages/${item}`}`}
                                        _hover={{color: accentColor}}
                                    >
                                        {getTranslation(`nav_${item}`) ||
                                            (item === 'home' ? 'Home' :
                                                item === 'about' ? 'About' :
                                                    item === 'contact' ? 'Contact' :
                                                        item === 'playground' ? 'Playground' :
                                                            item === 'privacy' ? 'Privacy Policy' : 'Terms of Use')}
                                    </Link>
                                </ListItem>
                            ))}
                        </List>
                    </Box>

                    {/* Contact Section */}
                    <Box flex={1} minW={{base: '100%', lg: '200px'}}>
                        <Heading as="h3" size="sm" mb={4}>
                            {getTranslation("footer_contact") || "Contact Us"}
                        </Heading>
                        <VStack align="start" spacing={3}>
                            <HStack>
                                <Icon as={FaMapMarkerAlt} color={accentColor}/>
                                <Text>Prague, Czech Republic</Text>
                            </HStack>
                            <HStack>
                                <Icon as={FaPhoneAlt} color={accentColor}/>
                                <Link href="tel:+420773239253" _hover={{color: accentColor}}>+420 773 239 253</Link>
                            </HStack>
                            <HStack>
                                <Icon as={FaEnvelope} color={accentColor}/>
                                <Link href="mailto:support@czechfabric.cz"
                                      _hover={{color: accentColor}}>support@czechfabric.cz</Link>
                            </HStack>
                        </VStack>
                    </Box>

                    {/* Resources Section */}
                    <Box flex={1} minW={{base: '100%', lg: '150px'}}>
                        <Heading as="h3" size="sm" mb={4}>
                            {getTranslation("footer_resources") || "Resources"}
                        </Heading>
                        <List spacing={2}>
                            {['docs', 'sdk', 'github'].map((resource) => (
                                <ListItem key={resource}>
                                    <Link
                                        href={`https://github.com/czechfabric/${resource === 'github' ? '' : `czechfabric_${resource}`}`}
                                        target="_blank"
                                        _hover={{color: accentColor}}
                                    >
                                        <HStack>
                                            <Icon as={FaGithub} color={accentColor}/>
                                            <Text>
                                                {resource === 'docs' ? 'Docs' :
                                                    resource === 'sdk' ? 'SDKs' : 'GitHub'}
                                            </Text>
                                        </HStack>
                                    </Link>
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </Stack>

                <Box borderTop="1px" borderColor={textGray} pt={6} pb={4}>
                    <Text color={textGray} textAlign="center" fontSize="sm">
                        © 2025 CzechFabric. All rights reserved.
                    </Text>
                </Box>
            </Container>

            {/* Additional components */}
            <Box>
                <Outlet/>
                <CookieBanner/>
            </Box>
        </Box>
    );
};

export default Footer;