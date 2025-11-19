// components/Legal/LegalLayout.tsx
import { Box, Heading, Text, Container } from '@chakra-ui/react';

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export const LegalLayout = ({
  title,
  lastUpdated,
  children
}: LegalLayoutProps) => {
  return (
    <Box py={20} bg="gray.50">
      <Container maxW="container.lg">
        <Heading as="h1" size="2xl" mb={4}>
          {title}
        </Heading>
        <Text color="gray.500" mb={12}>
          Last updated: {lastUpdated}
        </Text>

        <Box bg="white" p={8} borderRadius="lg" boxShadow="md">
          {children}
        </Box>
      </Container>
    </Box>
  );
};