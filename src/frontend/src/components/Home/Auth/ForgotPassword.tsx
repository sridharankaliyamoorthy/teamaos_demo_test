import {
    Box,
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
    useColorModeValue,
    Flex // Added Flex component
} from "@chakra-ui/react";
import {useMutation} from "@tanstack/react-query";
import {createFileRoute, redirect} from "@tanstack/react-router";
import {type SubmitHandler, useForm} from "react-hook-form";

import {Link as RouterLink} from "@tanstack/react-router";
import Navbar from "../Navbar";
import Footer from "../Footer";
import {emailPattern, handleError} from "../../../utils.ts";
import useCustomToast from "../../../hooks/useCustomToast.ts";
import {useTranslationHelper} from "../../../utils/translationHelper.ts";
import {CoreAuthService} from "../../../client";
import {isLoggedIn} from "../../../hooks/useAuth.ts";

export const Route = createFileRoute("/auth/recover-password")({
    component: RecoverPassword,
    beforeLoad: async () => {
        if (isLoggedIn()) {
            throw redirect({to: "/dashboard"});
        }
    },
});

interface FormData {
    email: string;
}

function RecoverPassword() {
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting},
    } = useForm<FormData>({
        mode: "onBlur",
        criteriaMode: "all",
        defaultValues: {email: ""},
    });

    const showToast = useCustomToast();
    const {getTranslation, isTranslationsLoading} = useTranslationHelper();
    const cardBg = useColorModeValue("white", "gray.700");
    const bgColor = useColorModeValue("gray.50", "gray.800");

    const mutation = useMutation({
        mutationFn: async (data: FormData) => {
            await CoreAuthService.recoverPassword({
                requestBody: {email: data.email},
            });
        },
        onSuccess: () => {
            showToast(
                getTranslation("recover_email_sent_title"),
                getTranslation("recover_email_sent_message"),
                "success"
            );
            reset();
        },
        onError: (err: unknown) => {
            handleError(err, showToast);
        },
    });

    if (isTranslationsLoading) {
        return <p>Loading translations...</p>;
    }

    const onSubmit: SubmitHandler<FormData> = (data) => {
        mutation.mutate(data);
    };

    return (
        <Flex direction="column" minH="100vh" bg={bgColor}>
            <Navbar/>
            <Flex
                flex="1"
                width="full"
                alignItems="center" // This centers vertically
                justifyContent="center" // This centers horizontally
                py={10}
            >
                <Container maxW="container.sm">
                    <Box
                        as="form"
                        onSubmit={handleSubmit(onSubmit)}
                        bg={cardBg}
                        p={8}
                        borderRadius="lg"
                        boxShadow="lg"
                        width="full"
                    >

                        <VStack spacing={6} align="stretch">
                            <Heading as="h1" size="xl" textAlign="center">
                                {getTranslation("recover_password_heading") || "Reset your password"}
                            </Heading>
                            <Text color="gray.600" textAlign="center">
                                {getTranslation("recover_password_text") ||
                                    "Enter your email and we'll send you a link to reset your password."}
                            </Text>

                            <FormControl isInvalid={!!errors.email}>
                                <FormLabel>{getTranslation("recover_email_placeholder") || "Email address"}</FormLabel>
                                <Input
                                    id="email"
                                    {...register("email", {
                                        required: getTranslation("recover_email_required") || "Email is required",
                                        pattern: emailPattern,
                                    })}
                                    placeholder={getTranslation("recover_email_placeholder") || "your@email.com"}
                                    type="email"
                                />
                                {errors.email && (
                                    <FormErrorMessage>{errors.email.message}</FormErrorMessage>
                                )}
                            </FormControl>

                            <Button
                                colorScheme="blue"
                                size="lg"
                                type="submit"
                                isLoading={isSubmitting}
                                isDisabled={isSubmitting}
                            >
                                {getTranslation("recover_reset_link_button") || "Send Reset Link"}
                            </Button>

                            <Text textAlign="center" mt={4}>
                                <Link
                                    as={RouterLink}
                                    to="/auth/login"
                                    color="blue.500"
                                    fontWeight="medium"
                                >
                                    {getTranslation("back_to_login") || "Back to login"}
                                </Link>
                                {" | "}
                                <Link
                                    as={RouterLink}
                                    to="/auth/signup"
                                    color="blue.500"
                                    fontWeight="medium"
                                >
                                    {getTranslation("back_to_signup") || "Create account"}
                                </Link>
                            </Text>
                        </VStack>

                    </Box>
                </Container>
            </Flex>
          <Footer />
        </Flex>

    );
}

export default RecoverPassword;