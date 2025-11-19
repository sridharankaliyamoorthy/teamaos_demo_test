import {
  Button,
  Container,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { type SubmitHandler, useForm } from "react-hook-form";
import { isLoggedIn } from "../../hooks/useAuth.ts";
import useCustomToast from "../../hooks/useCustomToast.ts";
import { useTranslationHelper } from "../../utils/translationHelper.ts";
import { ApiError, CoreAuthService } from "../../client";
import { confirmPasswordRules, handleError, passwordRules } from "../../utils.ts";
import { Link as RouterLink } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/reset-password")({
  component: ResetPassword,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({ to: "/" });
    }
  },
});

interface NewPasswordForm {
  new_password: string;
  confirm_password: string;
  [key: string]: unknown;
}

function ResetPassword() {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordForm>({
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: { new_password: "" },
  });

  const showToast = useCustomToast();
  const navigate = useNavigate();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const mutation = useMutation({
    mutationFn: async (data: { new_password: string }) => {
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) {
        throw new Error("Invalid or missing token.");
      }

      await CoreAuthService.resetPassword({
        requestBody: {
          new_password: data.new_password,
          token,
        },
      });
    },
    onSuccess: () => {
      showToast(
        getTranslation("reset_success_title"),
        getTranslation("reset_success_message"),
        "success"
      );
      reset();
      navigate({ to: "/auth/login" });
    },
    onError: (err: ApiError) => {
      handleError(err, showToast);
    },
  });

  if (isTranslationsLoading) {
    return <p>Loading translations...</p>;
  }

  const onSubmit: SubmitHandler<NewPasswordForm> = async (data) => {
    mutation.mutate(data);
  };

  return (
    <Container
      as="form"
      onSubmit={handleSubmit(onSubmit)}
      maxW={{ base: "100%", sm: "xs", md: "sm" }}
      minH="100vh"
      py={12}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      gap={6}
    >
      <VStack spacing={5} align="stretch">
        <Heading size="lg" textAlign="center" color="ui.main">
          {getTranslation("reset_password_heading")}
        </Heading>

        <Text textAlign="center">{getTranslation("reset_password_text")}</Text>

        <FormControl isInvalid={!!errors.new_password}>
          <FormLabel>{getTranslation("reset_new_password_label")}</FormLabel>
          <Input
            {...register("new_password", passwordRules())}
            placeholder={getTranslation("reset_new_password_placeholder")}
            type="password"
          />
          {errors.new_password && (
            <FormErrorMessage>{errors.new_password.message}</FormErrorMessage>
          )}
        </FormControl>

        <FormControl isInvalid={!!errors.confirm_password}>
          <FormLabel>{getTranslation("reset_confirm_password_label")}</FormLabel>
          <Input
            {...register("confirm_password", confirmPasswordRules(getValues))}
            placeholder={getTranslation("reset_confirm_password_placeholder")}
            type="password"
          />
          {errors.confirm_password && (
            <FormErrorMessage>{errors.confirm_password.message}</FormErrorMessage>
          )}
        </FormControl>

        <Button
          variant="solid"
          colorScheme="teal"
          type="submit"
          isLoading={isSubmitting}
          isDisabled={isSubmitting}
        >
          {getTranslation("reset_password_button")}
        </Button>

        {/* 🔁 Navigation Options */}
        <Text textAlign="center" fontSize="sm" mt={4}>
          <Link as={RouterLink} to="/auth/login" color="blue.500" fontWeight="medium">
            {getTranslation("back_to_login")}
          </Link>{" "}
          |{" "}
          <Link as={RouterLink} to="/auth/signup" color="blue.500" fontWeight="medium">
            {getTranslation("back_to_signup")}
          </Link>
        </Text>
      </VStack>
    </Container>
  );
}

export default ResetPassword;
