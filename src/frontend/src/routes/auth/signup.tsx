// import {
//   Button,
//   Container,
//   Divider,
//   Flex,
//   FormControl,
//   FormErrorMessage,
//   FormLabel,
//   Image,
//   Input,
//   Link,
//   Text,
//   VStack,
// } from "@chakra-ui/react";
// import { Link as RouterLink, createFileRoute, redirect } from "@tanstack/react-router";
// import { type SubmitHandler, useForm } from "react-hook-form";
//
// import Logo from "/assets/images/logos/czfb_logo.svg";
// import type { UserCreate } from "../../client";
// import useAuth, { isLoggedIn } from "../../hooks/useAuth";
// import { emailPattern, passwordRules } from "../../utils";
// import SocialLoginButtons from "../../components/Common/SocialLoginButtons";
// import { useTranslationHelper } from "../../utils/translationHelper";
//
// export const Route = createFileRoute("/auth/signup")({
//   component: SignUp,
//   beforeLoad: async () => {
//     if (isLoggedIn()) {
//       throw redirect({ to: "/" });
//     }
//   },
// });
//
// interface UserRegisterForm extends UserCreate {
//   confirm_password: string;
// }
//
// function SignUp() {
//   const { signUpMutation, oauthUrls } = useAuth();
//   const {
//     register,
//     handleSubmit,
//     getValues,
//     formState: { errors, isSubmitting },
//   } = useForm<UserRegisterForm>({
//     mode: "onBlur",
//     criteriaMode: "all",
//     defaultValues: {
//       email: "",
//       full_name: "",
//       password: "",
//       confirm_password: "",
//       preferred_language: "en",
//     },
//   });
//
//   const { getTranslation, isTranslationsLoading } = useTranslationHelper();
//
//   if (isTranslationsLoading) {
//     return <p>Loading translations...</p>;
//   }
//
//   const onSubmit: SubmitHandler<UserRegisterForm> = async (data) => {
//     const { confirm_password, ...userData } = data;
//     try {
//       await signUpMutation.mutateAsync(userData);
//     } catch (error) {
//       console.error("Signup failed", error);
//     }
//   };
//
//   return (
//     <Flex minH="100vh" align="center" justify="center" bg="gray.50" px={4}>
//       <Container
//         as="form"
//         onSubmit={handleSubmit(onSubmit)}
//         maxW={{ base: "100%", sm: "xs", md: "sm" }}
//         bg="white"
//         p={{ base: 6, md: 10 }}
//         rounded="xl"
//         shadow="md"
//       >
//         <VStack spacing={5} align="stretch" w="full">
//           <Flex justify="center">
//             <Image src={Logo} alt={getTranslation("logo_alt")} maxW="120px" />
//           </Flex>
//
//           <FormControl id="full_name" isInvalid={!!errors.full_name}>
//             <FormLabel>{getTranslation("form_label_full_name")}</FormLabel>
//             <Input
//               {...register("full_name", {
//                 required: getTranslation("form_validation_full_name_required"),
//                 minLength: 3,
//               })}
//               placeholder={getTranslation("form_placeholder_full_name")}
//               type="text"
//               required
//             />
//             {errors.full_name && (
//               <FormErrorMessage>{errors.full_name.message}</FormErrorMessage>
//             )}
//           </FormControl>
//
//           <FormControl id="email" isInvalid={!!errors.email}>
//             <FormLabel>{getTranslation("form_label_email")}</FormLabel>
//             <Input
//               {...register("email", {
//                 required: getTranslation("form_validation_email_required"),
//                 pattern: emailPattern,
//               })}
//               placeholder={getTranslation("form_placeholder_email")}
//               type="email"
//               required
//             />
//             {errors.email && (
//               <FormErrorMessage>{errors.email.message}</FormErrorMessage>
//             )}
//           </FormControl>
//
//           <FormControl id="password" isInvalid={!!errors.password}>
//             <FormLabel>{getTranslation("form_label_set_password")}</FormLabel>
//             <Input
//               {...register("password", passwordRules())}
//               placeholder={getTranslation("form_placeholder_password")}
//               type="password"
//               required
//             />
//             {errors.password && (
//               <FormErrorMessage>{errors.password.message}</FormErrorMessage>
//             )}
//           </FormControl>
//
//           <FormControl id="confirm_password" isInvalid={!!errors.confirm_password}>
//             <FormLabel>{getTranslation("form_label_confirm_password")}</FormLabel>
//             <Input
//               {...register("confirm_password", {
//                 required: getTranslation("form_validation_confirm_password_required"),
//                 validate: (value) =>
//                   value === getValues().password ||
//                   getTranslation("form_validation_passwords_do_not_match"),
//               })}
//               placeholder={getTranslation("form_placeholder_confirm_password")}
//               type="password"
//               required
//             />
//             {errors.confirm_password && (
//               <FormErrorMessage>{errors.confirm_password.message}</FormErrorMessage>
//             )}
//           </FormControl>
//
//           <Button
//             variant="solid"
//             colorScheme="teal"
//             type="submit"
//             isLoading={isSubmitting}
//             isDisabled={isSubmitting}
//           >
//             {getTranslation("button_save")}
//           </Button>
//
//           <Divider />
//
//           <SocialLoginButtons oauthUrls={oauthUrls} />
//
//           <Text fontSize="sm" textAlign="center">
//             {getTranslation("login_already_have_account")}{" "}
//             <Link as={RouterLink} to="/auth/login" color="blue.500">
//               {getTranslation("login_signin")}
//             </Link>
//           </Text>
//         </VStack>
//       </Container>
//     </Flex>
//   );
// }
//
// export default SignUp;
import { createFileRoute } from "@tanstack/react-router";
import SignupPage from "../../components/Home/Auth/Signup.tsx";



export const Route = createFileRoute("/auth/signup")({
  component: SignupPage,
});
