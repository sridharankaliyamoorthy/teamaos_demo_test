import {
  Box,
  Button,
  Container,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Text,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { type SubmitHandler, useForm } from "react-hook-form";

import { CoreUserProfileService, Message } from "../../client";
import useCustomToast from "../../hooks/useCustomToast";
import useAuth from "../../hooks/useAuth";
import { handleError, passwordRules } from "../../utils";
import { useTranslationHelper } from "../../utils/translationHelper";

interface ChangePasswordForm {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

const ChangePassword = () => {
  const { user } = useAuth();
  const showToast = useCustomToast();
  const color = useColorModeValue("inherit", "ui.light");
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordForm>({ mode: "onBlur", criteriaMode: "all" });

  const mutation = useMutation<Message, unknown, Omit<ChangePasswordForm, "confirm_password">>({
    mutationFn: (data) =>
      CoreUserProfileService.changePassword({
        requestBody: data,
      }),
    onSuccess: () => {
      showToast(
        getTranslation("change_password_success_title"),
        getTranslation("change_password_success_message"),
        "success"
      );
      reset();
    },
    onError: (err) => {
      handleError(err, showToast);
    },
  });

  const onSubmit: SubmitHandler<ChangePasswordForm> = (data) => {
    const { confirm_password, ...rest } = data;
    mutation.mutate(rest);
  };

  if (isTranslationsLoading) return <Text>Loading translations...</Text>;

  if (user && user.auth_provider && user.auth_provider !== "local") {
    return (
      <Container maxW="full" py={4}>
        <Heading size="sm" mb={4}>
          {getTranslation("change_password_heading")}
        </Heading>
        <Text>{getTranslation("change_password_social_error")}</Text>
      </Container>
    );
  }

  return (
    <Container maxW="full" py={6}>
      <Heading size="sm" mb={4}>
        {getTranslation("change_password_heading")}
      </Heading>

      <Box as="form" onSubmit={handleSubmit(onSubmit)} w="100%">
        <VStack spacing={4} align="stretch" w={{ base: "full", md: "50%" }}>
          <FormControl isRequired isInvalid={!!errors.current_password}>
            <FormLabel color={color} htmlFor="current_password">
              {getTranslation("form_label_current_password")}
            </FormLabel>
            <Input
              id="current_password"
              type="password"
              placeholder={getTranslation("form_placeholder_current_password")}
              {...register("current_password", {
                required: getTranslation("form_validation_current_password_required"),
              })}
            />
            <FormErrorMessage>{errors.current_password?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isRequired isInvalid={!!errors.new_password}>
            <FormLabel htmlFor="new_password">
              {getTranslation("form_label_new_password")}
            </FormLabel>
            <Input
              id="new_password"
              type="password"
              placeholder={getTranslation("form_placeholder_new_password")}
              {...register("new_password", passwordRules())}
            />
            <FormErrorMessage>{errors.new_password?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isRequired isInvalid={!!errors.confirm_password}>
            <FormLabel htmlFor="confirm_password">
              {getTranslation("form_label_confirm_password")}
            </FormLabel>
            <Input
              id="confirm_password"
              type="password"
              placeholder={getTranslation("form_placeholder_confirm_password")}
              {...register("confirm_password", {
                validate: (value) =>
                  value === getValues().new_password ||
                  getTranslation("form_validation_passwords_do_not_match"),
              })}
            />
            <FormErrorMessage>{errors.confirm_password?.message}</FormErrorMessage>
          </FormControl>

          <Button type="submit" isLoading={isSubmitting} colorScheme="teal">
            {getTranslation("button_save")}
          </Button>
        </VStack>
      </Box>
    </Container>
  );
};

export default ChangePassword;
