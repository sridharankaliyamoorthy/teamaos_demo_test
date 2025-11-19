import { useState } from 'react';
import {
  Box,
  Heading,
  Text,
  Flex,
  FormControl,
  Input,
  Button,
  Container,
  useColorModeValue,
  FormLabel,
  useToast
} from '@chakra-ui/react';

export const CtaSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();
  const textWhite = useColorModeValue('white', 'white');
  const textLight = useColorModeValue('gray.300', 'gray.300');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mwpqqrjw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast({
          title: 'Thank you!',
          description: "We'll be in touch soon.",
          status: 'success',
          duration: 5000,
          isClosable: true,
        });
        setEmail('');
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: "Couldn't submit your request. Please try again.",
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box bg="gray.800" py={16} id="cta">
      <Container maxW="container.lg" textAlign="center">
        <Heading as="h1" fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }} color={textWhite} mb={8}>
          Join the CzechFabric Early Access Pilot
        </Heading>
        <Text fontSize="xl" color={textLight} maxW={{ lg: '75%' }} mx="auto" mb={12}>
          Help shape the AI-powered infrastructure layer for Czech public services. Whether you're a developer,
          designer, or city tech leader your feedback drives our future.
        </Text>

        <Box as="form" onSubmit={handleSubmit} maxW="600px" mx="auto">
          <Flex direction={{ base: 'column', md: 'row' }} gap={4} mb={4}>
            <FormControl flex={1}>
              <Input
                type="email"
                name="email"
                placeholder="Your email address"
                size="lg"
                required
                bg="white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormControl>
            <Button
              type="submit"
              colorScheme="green"
              color="black"
              size="lg"
              px={8}
              isLoading={isSubmitting}
              loadingText="Submitting"
            >
              Request Early Access
            </Button>
          </Flex>

          <Text color={textLight} fontSize="sm">
            No spam. Just focused updates and early access to CzechFabric tools.
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

export default CtaSection;