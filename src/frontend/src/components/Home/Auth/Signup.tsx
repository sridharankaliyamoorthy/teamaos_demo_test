import {
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Image,
  Input,
  Link,
  Text,
  VStack,
  useColorModeValue, Heading
} from "@chakra-ui/react";
import { Link as RouterLink, createFileRoute, redirect } from "@tanstack/react-router";
import { type SubmitHandler, useForm } from "react-hook-form";

import Logo from "/assets/images/logos/czfb_logo.svg";

import Navbar from "../Navbar";
import Footer from "../Footer";
import useAuth, {isLoggedIn} from "../../../hooks/useAuth.ts";
import {UserCreate} from "../../../client";
import {useTranslationHelper} from "../../../utils/translationHelper.ts";
import {emailPattern, passwordRules} from "../../../utils.ts";
import SocialLoginButtons from "../../Common/SocialLoginButtons.tsx";

export const Route = createFileRoute("/auth/signup")({
  component: SignUp,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({ to: "/dashboard" });
    }
  },
});

interface UserRegisterForm extends UserCreate {
  confirm_password: string;
}

function SignUp() {
  const { signUpMutation, oauthUrls } = useAuth();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<UserRegisterForm>({
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      email: "",
      full_name: "",
      password: "",
      confirm_password: "",
      preferred_language: "en",
    },
  });

  const { getTranslation, isTranslationsLoading } = useTranslationHelper();
  const bgColor = useColorModeValue("gray.50", "gray.800");
  const cardBg = useColorModeValue("white", "gray.700");

  if (isTranslationsLoading) {
    return <p>Loading translations...</p>;
  }

  const onSubmit: SubmitHandler<UserRegisterForm> = async (data) => {
    const { confirm_password, ...userData } = data;
    try {
      await signUpMutation.mutateAsync(userData);
    } catch (error) {
      console.error("Signup failed", error);
    }
  };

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
              <Image src={Logo} alt={getTranslation("logo_alt")} maxW="120px" mb={2} />
            </Flex>

            <Heading as="h1" size="xl" textAlign="center" mb={2}>
              {getTranslation("signup_title") || "Create an account"}
            </Heading>
            <Text color="gray.600" textAlign="center" mb={6}>
              {getTranslation("signup_subtitle") || "Get started with CzechFabric in minutes"}
            </Text>

            <FormControl id="full_name" isInvalid={!!errors.full_name}>
              <FormLabel>{getTranslation("form_label_full_name") || "Full name"}</FormLabel>
              <Input
                {...register("full_name", {
                  required: getTranslation("form_validation_full_name_required") || "Full name is required",
                  minLength: 3,
                })}
                placeholder={getTranslation("form_placeholder_full_name") || "John Doe"}
                type="text"
                required
              />
              {errors.full_name && (
                <FormErrorMessage>{errors.full_name.message}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl id="email" isInvalid={!!errors.email}>
              <FormLabel>{getTranslation("form_label_email") || "Email address"}</FormLabel>
              <Input
                {...register("email", {
                  required: getTranslation("form_validation_email_required") || "Email is required",
                  pattern: emailPattern,
                })}
                placeholder={getTranslation("form_placeholder_email") || "your@email.com"}
                type="email"
                required
              />
              {errors.email && (
                <FormErrorMessage>{errors.email.message}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl id="password" isInvalid={!!errors.password}>
              <FormLabel>{getTranslation("form_label_set_password") || "Password"}</FormLabel>
              <Input
                {...register("password", passwordRules())}
                placeholder={getTranslation("form_placeholder_password") || "••••••••"}
                type="password"
                required
              />
              {errors.password && (
                <FormErrorMessage>{errors.password.message}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl id="confirm_password" isInvalid={!!errors.confirm_password}>
              <FormLabel>{getTranslation("form_label_confirm_password") || "Confirm password"}</FormLabel>
              <Input
                {...register("confirm_password", {
                  required: getTranslation("form_validation_confirm_password_required") || "Please confirm your password",
                  validate: (value) =>
                    value === getValues().password ||
                    (getTranslation("form_validation_passwords_do_not_match") || "Passwords do not match"),
                })}
                placeholder={getTranslation("form_placeholder_confirm_password") || "••••••••"}
                type="password"
                required
              />
              {errors.confirm_password && (
                <FormErrorMessage>{errors.confirm_password.message}</FormErrorMessage>
              )}
            </FormControl>

            {/*<Checkbox*/}
            {/*  {...register("terms", {*/}
            {/*    required: getTranslation("form_validation_terms_required") || "You must accept the terms and conditions",*/}
            {/*  })}*/}
            {/*  isInvalid={!!errors.terms}*/}
            {/*>*/}
            {/*  {getTranslation("signup_agree_terms") || "I agree to the "}*/}
            {/*  <Link as={RouterLink} to="/terms" color="blue.500">*/}
            {/*    {getTranslation("terms_of_service") || "Terms of Service"}*/}
            {/*  </Link>*/}
            {/*  {getTranslation("signup_and") || " and "}*/}
            {/*  <Link as={RouterLink} to="/privacy" color="blue.500">*/}
            {/*    {getTranslation("privacy_policy") || "Privacy Policy"}*/}
            {/*  </Link>*/}
            {/*</Checkbox>*/}
            {/*{errors.terms && (*/}
            {/*  <FormErrorMessage>{errors.terms.message}</FormErrorMessage>*/}
            {/*)}*/}

            <Button
              variant="solid"
              colorScheme="blue"
              type="submit"
              isLoading={isSubmitting}
              isDisabled={isSubmitting}
              size="lg"
              width="full"
            >
              {getTranslation("button_save") || "Create Account"}
            </Button>

            <Divider />

            <SocialLoginButtons oauthUrls={oauthUrls} />

            <Text fontSize="sm" textAlign="center">
              {getTranslation("login_already_have_account") || "Already have an account?"}{" "}
              <Link as={RouterLink} to="/auth/login" color="blue.500">
                {getTranslation("login_signin") || "Sign in"}
              </Link>
            </Text>
          </VStack>
        </Container>
      </Flex>
      <Footer />
    </Box>
  );
}

export default SignUp;