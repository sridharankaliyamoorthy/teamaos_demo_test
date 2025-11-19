// src/components/Common/CookieBanner.tsx
import {
    Box,
    Button,
    Flex,
    Link,
    Text,
    useDisclosure,
    useColorModeValue,
    Slide,
} from "@chakra-ui/react";
import {useEffect} from "react";
import {useTranslationHelper} from "../../utils/translationHelper";

const COOKIE_KEY = "cookie_consent";

const CookieBanner = () => {
    const {isOpen, onOpen, onClose} = useDisclosure();
    const {getTranslation} = useTranslationHelper();

    const bgColor = useColorModeValue("gray.800", "gray.700");
    const textColor = useColorModeValue("whiteAlpha.900", "whiteAlpha.900");

    useEffect(() => {
        const consent = localStorage.getItem(COOKIE_KEY);
        if (!consent) onOpen();
        // if (consent === "accepted") loadAnalytics();
    }, [onOpen]);

    const handleAccept = () => {
        localStorage.setItem(COOKIE_KEY, "accepted");
        // loadAnalytics();
        onClose();
    };

    const handleDecline = () => {
        localStorage.setItem(COOKIE_KEY, "declined");
        onClose();
    };

    // const loadAnalytics = () => {
    //     const existing = document.querySelector(
    //         'script[src*="plausible.io/js/script"]'
    //     );
    //     if (!existing) {
    //         const script = document.createElement("script");
    //         script.src =
    //             "https://plausible.io/js/script.file-downloads.hash.outbound-links.pageview-props.revenue.tagged-events.js";
    //         script.setAttribute("data-domain", "czechfabric.cz");
    //         script.defer = true;
    //         document.head.appendChild(script);
    //     }
    // };


    return (
        <Slide direction="bottom" in={isOpen} style={{zIndex: 1400}}>
            <Box bg={bgColor} color={textColor} py={3} px={4} shadow="lg">
                <Flex
                    maxW="6xl"
                    mx="auto"
                    align="center"
                    justify="space-between"
                    wrap="wrap"
                    gap={3}
                >
                    <Text fontSize="sm">
                        {getTranslation("cookie_message") + " "}
                        <Link
                            href="/privacy-policy"
                            textDecoration="underline"
                            isExternal
                            color="green.200"
                        >
                            {getTranslation("cookie_learn_more")}
                        </Link>
                    </Text>

                    <Flex gap={2}>
                        <Button size="sm" colorScheme="green" onClick={handleAccept}>
                            {getTranslation("cookie_accept")}
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            colorScheme="whiteAlpha"
                            onClick={handleDecline}
                        >
                            {getTranslation("cookie_decline")}
                        </Button>
                    </Flex>
                </Flex>
            </Box>
        </Slide>
    );
};

export default CookieBanner;
