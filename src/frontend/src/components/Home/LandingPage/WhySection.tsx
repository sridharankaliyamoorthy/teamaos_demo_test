import {
  Box, Flex, Heading, List, ListItem, Icon, Text, Image,
  Container, useColorModeValue, VStack
} from '@chakra-ui/react';
import { FaShieldAlt, FaEye, FaPlug } from 'react-icons/fa';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";


const WhySection = () => {
  const { getTranslation } = useTranslationHelper();
  const bgItem = useColorModeValue('white', 'gray.700');
  const shadow = useColorModeValue('md', 'dark-lg');
  const successColor = useColorModeValue('green.500', 'green.300');
  const accentColor = useColorModeValue('blue.400', 'blue.300');
  const bgSection = useColorModeValue('gray.50', 'gray.800');

  return (
    <Box py={16} bg={bgSection}>
      <Container maxW="container.lg">
        <Flex direction={{ base: 'column-reverse', lg: 'row' }} align="center" gap={12}>
          <Box flex={1}>
            <Heading
              as="h1"
              fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
              mb={8}
              lineHeight="1.1"
            >
              {getTranslation("why.title") || "Why CzechFabric is Built for Modern Civic AI"}
            </Heading>

            <List spacing={6}>
              {[
                { icon: FaShieldAlt, key: 'privacy' },
                { icon: FaEye, key: 'transparency' },
                { icon: FaPlug, key: 'interoperability' }
              ].map((feature, index) => (
                <ListItem
                  key={index}
                  p={6}
                  borderRadius="xl"
                  boxShadow={shadow}
                  bg={bgItem}
                  _hover={{
                    transform: 'translateX(5px)',
                    boxShadow: 'lg'
                  }}
                  transition="all 0.3s ease"
                >
                  <Flex align="center">
                    <Icon as={feature.icon} color={successColor} boxSize={6} mr={4} />
                    <Box>
                      <Text fontWeight="bold" fontSize="lg">
                        {getTranslation(`why.${feature.key}.title`) ||
                          (feature.key === 'privacy' ? "Privacy-First Architecture" :
                           feature.key === 'transparency' ? "Full Transparency" :
                           "Open & Interoperable")}
                      </Text>
                      <Text color="gray.600">
                        {getTranslation(`why.${feature.key}.description`) ||
                          (feature.key === 'privacy' ? "Fully GDPR-compliant. No telemetry. No hidden tracking." :
                           feature.key === 'transparency' ? "Every tool, request, and response is inspectable and auditable." :
                           "Built on open protocols. Compatible with any assistant, LLM, or civic stack.")}
                      </Text>
                    </Box>
                  </Flex>
                </ListItem>
              ))}
            </List>
          </Box>

          <Box flex={1} textAlign="center">
            <Image
              src="/assets/images/offer/mcp-ui-1.png"
              alt={getTranslation("why.image.alt") || "MCP architecture diagram"}
              borderRadius="xl"
              boxShadow="2xl"
              maxW="100%"
              _hover={{ transform: 'scale(1.02)' }}
              transition="transform 0.3s ease"
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default WhySection;