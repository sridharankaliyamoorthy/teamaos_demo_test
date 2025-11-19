import { Box, Container, Text, VStack } from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";
import useAuth from "../../../hooks/useAuth";
import { useTranslationHelper } from "../../../utils/translationHelper";
import ApiLogsDashboard from "../../../components/ApiKeys/ApiLogsDashboard.tsx";


export const Route = createFileRoute("/_layout/dashboard/")({
  component: Dashboard,
});

function Dashboard() {
  const { user: currentUser } = useAuth();
  const displayName =
    currentUser?.full_name?.trim() || currentUser?.email || "Guest";

  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  if (isTranslationsLoading) {
    return <p>Loading translations...</p>;
  }

  const greeting = getTranslation("dashboard_hi", { name: displayName });
  const welcomeMsg = getTranslation("dashboard_welcome_back",{ name: displayName });

  return (
    <Container maxW="container.lg" py={{ base: 8, md: 12 }}>
      <VStack spacing={6} align="stretch">
        {/* Existing welcome section */}
        <Box>
          <Text
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            lineHeight="short"
          >
            {greeting}
          </Text>
          <Text fontSize={{ base: "sm", md: "md" }} color="gray.600">
            {welcomeMsg}
          </Text>
        </Box>

        {/* API Dashboard Section */}
        <Box mt={8}>
          <Text
            fontSize={{ base: "xl", md: "2xl" }}
            fontWeight="bold"
            mb={4}
          >
            {getTranslation("dashboard_api_usage") || "API Usage Analytics"}
          </Text>
          <ApiLogsDashboard />
        </Box>
      </VStack>
    </Container>
  );
}

export default Dashboard;