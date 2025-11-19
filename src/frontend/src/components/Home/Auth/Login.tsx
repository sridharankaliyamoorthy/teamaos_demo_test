import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  FormControl,
  FormErrorMessage,
  Icon,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Text,
  useBoolean,
  VStack,
  useColorModeValue, Heading, FormLabel
} from "@chakra-ui/react";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { Link as RouterLink, createFileRoute, redirect } from "@tanstack/react-router";
import { type SubmitHandler, useForm } from "react-hook-form";

import Logo from "/assets/images/logos/czfb_logo.svg";

import Navbar from "../Navbar";
import Footer from "../Footer";
import useAuth, {isLoggedIn} from "../../../hooks/useAuth.ts";
import {useTranslationHelper} from "../../../utils/translationHelper.ts";
import useCustomToast from "../../../hooks/useCustomToast.ts";
import {emailPattern} from "../../../utils.ts";
import SocialLoginButtons from "../../Common/SocialLoginButtons.tsx";

export const Route = createFileRoute("/auth/login")({
  component: Login,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({ to: "/dashboard" });
    }
  },
});

type LoginFormInput = {
  username: string;
  password: string;
};

function Login() {
  const [show, setShow] = useBoolean();
  const { loginMutation, oauthUrls, error, resetError } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInput>({
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  useCustomToast();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  if (isTranslationsLoading) {
    return <p>Loading translations...</p>;
  }

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    if (isSubmitting) return;
    resetError();
    try {
      await loginMutation.mutateAsync(data);
    } catch {
      // handled in useAuth
    }
  };

  const bgColor = useColorModeValue("gray.50", "gray.800");
  const cardBg = useColorModeValue("white", "gray.700");

  return (
    <Box>
      <Navbar />
      <Flex minH="calc(100vh - 80px)" align="center" justify="center" bg={bgColor} px={4}>
        <Container
          as="form"
          onSubmit={handleSubmit(onSubmit)}
          maxW={{ base: "100%", sm: "xs", md: "sm" }}
          bg={cardBg}
          p={{ base: 6, md: 10 }}
          rounded="xl"
          shadow="md"
        >
          <VStack spacing={5} align="stretch" w="full">
            <Flex justify="center">
              <Image
                src={Logo}
                alt="CZFB Logo"
                maxW="120px"
                height="auto"
                mb={2}
              />
            </Flex>

            <Heading as="h1" size="xl" textAlign="center" mb={2}>
              {getTranslation("login_welcome_back") || "Welcome back"}
            </Heading>
            <Text color="gray.600" textAlign="center" mb={6}>
              {getTranslation("login_subtitle") || "Sign in to access your CzechFabric dashboard"}
            </Text>

            <FormControl id="username" isInvalid={!!errors.username || !!error}>
              <FormLabel>{getTranslation("login_email_or_username_placeholder") || "Email or username"}</FormLabel>
              <Input
                {...register("username", {
                  required: getTranslation("login_username_required"),
                  pattern: emailPattern,
                })}
                placeholder={getTranslation("login_email_or_username_placeholder")}
                type="text"
                aria-label={getTranslation("login_email_or_username_placeholder")}
                required
              />
              {errors.username && (
                <FormErrorMessage>{errors.username.message}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl id="password" isInvalid={!!errors.password || !!error}>
              <FormLabel>{getTranslation("login_password_placeholder") || "Password"}</FormLabel>
              <InputGroup>
                <Input
                  {...register("password", {
                    required: getTranslation("login_password_required"),
                  })}
                  type={show ? "text" : "password"}
                  placeholder={getTranslation("login_password_placeholder")}
                  required
                />
                <InputRightElement>
                  <Icon
                    as={show ? ViewOffIcon : ViewIcon}
                    onClick={setShow.toggle}
                    cursor="pointer"
                    color="gray.500"
                  />
                </InputRightElement>
              </InputGroup>
              {errors.password && (
                <FormErrorMessage>{errors.password.message}</FormErrorMessage>
              )}
              {error && <FormErrorMessage>{error}</FormErrorMessage>}
            </FormControl>

            <Link
              as={RouterLink}
              to="/auth/recover-password"
              fontSize="sm"
              color="blue.500"
              textAlign="right"
            >
              {getTranslation("login_forgot_password") || "Forgot password?"}
            </Link>

            <Button
              variant="solid"
              colorScheme="blue"
              type="submit"
              isLoading={isSubmitting}
              isDisabled={isSubmitting}
              size="lg"
              width="full"
            >
              {getTranslation("login_button") || "Sign In"}
            </Button>

            <Divider />

            <SocialLoginButtons oauthUrls={oauthUrls} />

            <Text fontSize="sm" textAlign="center">
              {getTranslation("login_no_account") || "Don't have an account?"}{" "}
              <Link as={RouterLink} to="/auth/signup" color="blue.500">
                {getTranslation("login_signup") || "Sign up"}
              </Link>
            </Text>
          </VStack>
        </Container>
      </Flex>
      <Footer />
    </Box>
  );
}

export default Login;