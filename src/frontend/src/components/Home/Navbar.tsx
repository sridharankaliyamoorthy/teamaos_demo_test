import {
    Box,
    Flex,
    Heading,
    Link,
    Button,
    Icon,
    Stack,
    useDisclosure,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Image,
    Text,
    useColorModeValue,
    HStack,
    Container,
    IconButton
} from '@chakra-ui/react';
import {FaBars, FaChevronDown} from 'react-icons/fa';
import {Link as RouterLink} from '@tanstack/react-router';
import {useTranslationHelper} from "../../utils/translationHelper.ts";
import logo from "/assets/images/logos/czfb_logo.svg";
import {CloseIcon} from "@chakra-ui/icons";

interface NavbarProps {
    activeLink?: 'home' | 'about' | 'why' | 'promo' | 'playground' | 'privacy' | 'terms' | 'contact';
}

const Navbar = ({activeLink = 'home'}: NavbarProps) => {
    const {isOpen, onOpen, onClose} = useDisclosure();
    const {
        getTranslation,
        language,
        setLanguage,
        isTranslationsLoading
    } = useTranslationHelper();

    const textWhite = useColorModeValue('white', 'white');
    const menuBg = useColorModeValue("white", "gray.700");
    const menuColor = useColorModeValue("black", "white");

    const handleLangChange = (lang: string) => {
        setLanguage(lang);
    };

    if (isTranslationsLoading) return null;

    const LangSwitcher = (
        <Menu>
            <MenuButton
                as={Button}
                size="sm"
                rightIcon={<Icon as={FaChevronDown}/>}
                bg="transparent"
                color={textWhite}
                _hover={{bg: 'rgba(255,255,255,0.1)'}}
                _active={{bg: 'rgba(255,255,255,0.2)'}}
            >
                🌐 {language.toUpperCase()}
            </MenuButton>
            <MenuList bg={menuBg} color={menuColor}>
                <MenuItem onClick={() => handleLangChange("en")}>🇬🇧 English</MenuItem>
                <MenuItem onClick={() => handleLangChange("cs")}>🇨🇿 Čeština</MenuItem>
            </MenuList>
        </Menu>
    );

    return (
        <Box as="nav" position="fixed" w="100%" zIndex="sticky" bg="gray.900" py={3}>
            <Container maxW="container.lg">
                <Flex justify="space-between" align="center">
                    {/* Logo with fallback - now larger */}
                    <Flex align="center">
                        <Image
                            src={logo}
                            alt="CzechFabric Logo"
                            height="40px" // Increased from 32px to 40px
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = "none";
                                const fallback = document.getElementById("fallback-logo-text");
                                if (fallback) fallback.style.display = "block";
                            }}
                        />
                        <Text
                            id="fallback-logo-text"
                            fontSize="xl" // Increased from lg to xl
                            fontWeight="bold"
                            color={textWhite}
                            display="none"
                            ml={3} // Slightly increased margin
                        >
                            CzechFabric
                        </Text>
                    </Flex>

                    {/* Mobile menu button */}
                    <Box display={{base: 'block', md: 'none'}}>
                        <IconButton
                            aria-label="Toggle menu"
                            icon={<Icon as={isOpen ? CloseIcon : FaBars}/>}
                            variant="ghost"
                            color={textWhite}
                            onClick={isOpen ? onClose : onOpen}
                            fontSize="xl" // Larger icon for mobile menu
                        />
                    </Box>

                    {/* Desktop navigation */}
                    <Box display={{base: 'none', md: 'block'}}>
                        <HStack spacing={6} align="center"> {/* Increased spacing from 5 to 6 */}
                            <Link
                                as={RouterLink}
                                to="/"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md" // Explicit font size
                                borderBottom={activeLink === 'home' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("nav_home") || "Home"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/about"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md"
                                borderBottom={activeLink === 'about' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("nav_about") || "About"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/#why"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md"
                                borderBottom={activeLink === 'why' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("nav_why") || "Why"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/#promo"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md"
                                borderBottom={activeLink === 'promo' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("nav_promo") || "Promo"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/playground"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md"
                                borderBottom={activeLink === 'playground' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("footer_playground") || "Playground"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/contact"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="md"
                                borderBottom={activeLink === 'contact' ? '2px solid white' : 'none'}
                                _hover={{textDecoration: 'none', opacity: 0.8}}
                            >
                                {getTranslation("footer_contact") || "Contact Us"}
                            </Link>

                            <Button
                                as={RouterLink}
                                to="/dashboard"
                                colorScheme="green"
                                size="md" // Changed from sm to md for better proportion
                                px={5}
                                _hover={{transform: 'scale(1.05)'}}
                            >
                                {getTranslation("nav_try_now") || "Try Now"}
                            </Button>

                            {LangSwitcher}
                        </HStack>
                    </Box>
                </Flex>

                {/* Mobile menu */}
                {isOpen && (
                    <Box pb={4} display={{md: 'none'}}>
                        <Stack spacing={4} pt={4}>
                            <Link
                                as={RouterLink}
                                to="/"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="lg" // Larger text for mobile
                                onClick={onClose}
                                py={2}
                            >
                                {getTranslation("nav_home") || "Home"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/about"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="lg"
                                onClick={onClose}
                                py={2}
                            >
                                {getTranslation("nav_about") || "About"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/#why"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="lg"
                                onClick={onClose}
                                py={2}
                            >
                                {getTranslation("nav_why") || "Why"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/#promo"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="lg"
                                onClick={onClose}
                                py={2}
                            >
                                {getTranslation("nav_promo") || "Promo"}
                            </Link>
                            <Link
                                as={RouterLink}
                                to="/pages/playground"
                                color={textWhite}
                                fontWeight="medium"
                                fontSize="lg"
                                onClick={onClose}
                                py={2}
                            >
                                {getTranslation("footer_playground") || "Playground"}
                            </Link>

                            <Button
                                as={RouterLink}
                                to="/dashboard"
                                colorScheme="green"
                                size="md"
                                onClick={onClose}
                                mt={2}
                            >
                                {getTranslation("nav_try_now") || "Try Now"}
                            </Button>

                            <Box mt={2}>
                                {LangSwitcher}
                            </Box>
                        </Stack>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Navbar;