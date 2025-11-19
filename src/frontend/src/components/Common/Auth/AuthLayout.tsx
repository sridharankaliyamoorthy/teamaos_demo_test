// components/Auth/AuthLayout.tsx
import { Box, Heading, Text, Container, Link } from '@chakra-ui/react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLinkHref: string;
}

export const AuthLayout = ({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkHref
}: AuthLayoutProps) => {
  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="container.md" py={20}>
        <Box
          bg="white"
          p={8}
          borderRadius="lg"
          boxShadow="lg"
          maxW="md"
          mx="auto"
        >
          <Heading as="h1" size="xl" mb={2} textAlign="center">
            {title}
          </Heading>
          <Text color="gray.600" mb={8} textAlign="center">
            {subtitle}
          </Text>

          {children}

          <Text mt={6} textAlign="center" color="gray.600">
            {footerText}{' '}
            <Link href={footerLinkHref} color="blue.500" fontWeight="medium">
              {footerLinkText}
            </Link>
          </Text>
        </Box>
      </Container>
    </Box>
  );
};