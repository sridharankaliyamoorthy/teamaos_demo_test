// import {
//   Button,
//   Container,
//   FormControl,
//   FormErrorMessage,
//   Heading,
//   Input,
//   Link,
//   Text,
//   VStack,
// } from "@chakra-ui/react";
// import { useMutation } from "@tanstack/react-query";
// import { createFileRoute, redirect } from "@tanstack/react-router";
// import { type SubmitHandler, useForm } from "react-hook-form";
// import { isLoggedIn } from "../../hooks/useAuth.ts";
// import useCustomToast from "../../hooks/useCustomToast.ts";
// import { CoreAuthService } from "../../client";
// import { useTranslationHelper } from "../../utils/translationHelper.ts";
// import { emailPattern, handleError } from "../../utils.ts";
// import { Link as RouterLink } from "@tanstack/react-router";
//
// export const Route = createFileRoute("/auth/recover-password")({
//   component: RecoverPassword,
//   beforeLoad: async () => {
//     if (isLoggedIn()) {
//       throw redirect({ to: "/" });
//     }
//   },
// });
//
// interface FormData {
//   email: string;
// }
//
// function RecoverPassword() {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm<FormData>({
//     mode: "onBlur",
//     criteriaMode: "all",
//     defaultValues: { email: "" },
//   });
//
//   const showToast = useCustomToast();
//   const { getTranslation, isTranslationsLoading } = useTranslationHelper();
//
//   const mutation = useMutation({
//     mutationFn: async (data: FormData) => {
//       await CoreAuthService.recoverPassword({
//         requestBody: { email: data.email },
//       });
//     },
//     onSuccess: () => {
//       showToast(
//         getTranslation("recover_email_sent_title"),
//         getTranslation("recover_email_sent_message"),
//         "success"
//       );
//       reset();
//     },
//     onError: (err: unknown) => {
//       handleError(err, showToast);
//     },
//   });
//
//   if (isTranslationsLoading) {
//     return <p>Loading translations...</p>;
//   }
//
//   const onSubmit: SubmitHandler<FormData> = (data) => {
//     mutation.mutate(data);
//   };
//
//   return (
//     <Container
//       as="form"
//       onSubmit={handleSubmit(onSubmit)}
//       maxW={{ base: "100%", sm: "xs", md: "sm" }}
//       minH="100vh"
//       py={12}
//       display="flex"
//       flexDirection="column"
//       justifyContent="center"
//     >
//       <VStack spacing={5} align="stretch">
//         <Heading size="lg" color="ui.main" textAlign="center">
//           {getTranslation("recover_password_heading")}
//         </Heading>
//
//         <Text align="center" fontSize="sm">
//           {getTranslation("recover_password_text")}
//         </Text>
//
//         <FormControl isInvalid={!!errors.email}>
//           <Input
//             id="email"
//             {...register("email", {
//               required: getTranslation("recover_email_required"),
//               pattern: emailPattern,
//             })}
//             placeholder={getTranslation("recover_email_placeholder")}
//             type="email"
//           />
//           {errors.email && (
//             <FormErrorMessage>{errors.email.message}</FormErrorMessage>
//           )}
//         </FormControl>
//
//         <Button
//           variant="solid"
//           colorScheme="teal"
//           type="submit"
//           isLoading={isSubmitting}
//           isDisabled={isSubmitting}
//         >
//           {getTranslation("recover_reset_link_button")}
//         </Button>
//
//         {/* 🔁 Navigation Links */}
//         <Text textAlign="center" fontSize="sm" mt={4}>
//           <Link as={RouterLink} to="/auth/login" color="blue.500" fontWeight="medium">
//             {getTranslation("back_to_login")}
//           </Link>{" "}
//           |{" "}
//           <Link as={RouterLink} to="/auth/signup" color="blue.500" fontWeight="medium">
//             {getTranslation("back_to_signup")}
//           </Link>
//         </Text>
//       </VStack>
//     </Container>
//   );
// }
//
// export default RecoverPassword;
import { createFileRoute } from "@tanstack/react-router";
import ForgotPasswordPage from "../../components/Home/Auth/ForgotPassword.tsx";



export const Route = createFileRoute("/auth/recover-password")({
  component: ForgotPasswordPage,
});
