// import { Button, Container, Text, VStack, Box, Heading } from "@chakra-ui/react";
// import { Link as RouterLink } from "@tanstack/react-router";
// import { useTranslationHelper } from "../../utils/translationHelper";
// import Navbar from "../Home/Navbar.tsx";
// import Footer from "../Home/Footer.tsx";
// import { Suspense } from "react";
//
// const NotFoundContent = () => {
//   const { getTranslation } = useTranslationHelper();
//
//   const t = (key: string, fallback: string) => getTranslation(key) || fallback;
//
//   return (
//     <Box>
//       <Navbar />
//       <Box py={20} bg="gray.50">
//         <Container
//           maxW="container.lg"
//           display="flex"
//           alignItems="center"
//           justifyContent="center"
//           px={4}
//           textAlign="center"
//         >
//           <VStack spacing={6}>
//             <Heading
//               fontSize={{ base: "6xl", md: "8xl" }}
//               fontWeight="bold"
//               color="ui.main"
//               lineHeight="1"
//             >
//               404
//             </Heading>
//             <Text fontSize="xl" fontWeight="medium">
//               {t("notfound_oops", "Oops! Something went wrong.")}
//             </Text>
//             <Text fontSize="md" color="gray.600" maxW="md">
//               {t("notfound_page_not_found", "We couldn't find the page you're looking for.")}
//             </Text>
//             <Button
//               as={RouterLink}
//               to="/"
//               colorScheme="blue"
//               size="lg"
//               mt={4}
//             >
//               {t("notfound_button_go_back", "Go back home")}
//             </Button>
//           </VStack>
//         </Container>
//       </Box>
//       <Footer />
//     </Box>
//   );
// };
//
// const NotFound = () => {
//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <NotFoundContent />
//     </Suspense>
//   );
// };
//
// export default NotFound;
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
const NotFoundRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate({ to: "/" }), 3000); // Redirect after 3 seconds
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Page not found</h1>
      <p>Redirecting to home...</p>
    </div>
  );
};

export default NotFoundRedirect;