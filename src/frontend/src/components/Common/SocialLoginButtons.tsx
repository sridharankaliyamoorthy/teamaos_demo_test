// import { Button, Flex, Spinner } from "@chakra-ui/react";
// import { FaGoogle, FaFacebook } from "react-icons/fa";
// import { useTranslationHelper } from "../../utils/translationHelper";
//
// interface SocialLoginButtonsProps {
//   oauthUrls: {
//     google?: string | null;
//     facebook?: string | null;
//     github?: string | null;
//   };
//   buttonTextPrefix?: string;
// }
//
// const SocialLoginButtons = ({ oauthUrls }: SocialLoginButtonsProps) => {
//   const { getTranslation, isTranslationsLoading, error } = useTranslationHelper();
//
//   // Still render buttons even if translations are loading or failed
//   const googleText = getTranslation("social_continue_with_google") || "Continue with Google";
//   const facebookText = getTranslation("social_continue_with_facebook") || "Continue with Facebook";
//
//   return (
//     <Flex direction="column" gap={3}>
//       {oauthUrls.google && (
//         <Button
//           leftIcon={<FaGoogle />}
//           variant="outline"
//           w="full"
//           as="a"
//           href={oauthUrls.google}
//           aria-label={googleText}
//         >
//           {isTranslationsLoading ? <Spinner size="sm" /> : googleText}
//         </Button>
//       )}
//       {oauthUrls.facebook && (
//         <Button
//           leftIcon={<FaFacebook />}
//           variant="outline"
//           w="full"
//           colorScheme="facebook"
//           as="a"
//           href={oauthUrls.facebook}
//           aria-label={facebookText}
//         >
//           {isTranslationsLoading ? <Spinner size="sm" /> : facebookText}
//         </Button>
//       )}
//     </Flex>
//   );
// };
//
// export default SocialLoginButtons;
import {
    Button,
    Flex,
    Spinner,
    useColorModeValue,
    Text,
    Divider,
    Icon
} from "@chakra-ui/react";
import {FaGoogle, FaFacebook, FaGithub} from "react-icons/fa";
import {useTranslationHelper} from "../../utils/translationHelper";

interface SocialLoginButtonsProps {
    oauthUrls: {
        google?: string | null;
        facebook?: string | null;
        github?: string | null;
    };
    buttonTextPrefix?: string;
}

const SocialLoginButtons = ({oauthUrls}: SocialLoginButtonsProps) => {
    const {getTranslation, isTranslationsLoading} = useTranslationHelper();

    // Default text if translations are loading or not available
    const googleText = getTranslation("social_continue_with_google") || "Continue with Google";
    const facebookText = getTranslation("social_continue_with_facebook") || "Continue with Facebook";
    const githubText = getTranslation("social_continue_with_github") || "Continue with GitHub";

    // Colors matching the new template
    const buttonBg = useColorModeValue("white", "gray.700");
    const buttonBorder = useColorModeValue("gray.200", "gray.600");
    const buttonHoverBg = useColorModeValue("gray.50", "gray.600");

    return (
        <Flex direction="column" gap={4} w="full">
            <Flex align="center" gap={3}>
                <Divider borderColor="gray.300"/>
                <Text fontSize="sm" color="gray.500">
                    {getTranslation("social_login_divider") || "Or continue with"}
                </Text>
                <Divider borderColor="gray.300"/>
            </Flex>

            <Flex direction="column" gap={3} w="full">
                {oauthUrls.google && (
                    <Button
                        leftIcon={<Icon as={FaGoogle} color="red.500"/>}
                        variant="outline"
                        w="full"
                        bg={buttonBg}
                        borderColor={buttonBorder}
                        _hover={{bg: buttonHoverBg}}
                        _active={{bg: buttonHoverBg}}
                        as="a"
                        href={oauthUrls.google}
                        aria-label={googleText}
                        isLoading={isTranslationsLoading}
                        loadingText={googleText}
                    >
                        {googleText}
                    </Button>
                )}

                {oauthUrls.facebook && (
                    <Button
                        leftIcon={<Icon as={FaFacebook} color="blue.500"/>}
                        variant="outline"
                        w="full"
                        bg={buttonBg}
                        borderColor={buttonBorder}
                        _hover={{bg: buttonHoverBg}}
                        _active={{bg: buttonHoverBg}}
                        as="a"
                        href={oauthUrls.facebook}
                        aria-label={facebookText}
                        isLoading={isTranslationsLoading}
                        loadingText={facebookText}
                    >
                        {facebookText}
                    </Button>
                )}

                {oauthUrls.github && (
                    <Button
                        leftIcon={<Icon as={FaGithub}/>}
                        variant="outline"
                        w="full"
                        bg={buttonBg}
                        borderColor={buttonBorder}
                        _hover={{bg: buttonHoverBg}}
                        _active={{bg: buttonHoverBg}}
                        as="a"
                        href={oauthUrls.github}
                        aria-label={githubText}
                        isLoading={isTranslationsLoading}
                        loadingText={githubText}
                    >
                        {githubText}
                    </Button>
                )}
            </Flex>
        </Flex>
    );
};

export default SocialLoginButtons;