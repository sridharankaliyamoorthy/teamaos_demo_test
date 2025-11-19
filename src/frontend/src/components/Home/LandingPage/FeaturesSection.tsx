import {
  Box, SimpleGrid, Heading, Text, Image, Link, Container,
  useColorModeValue, VStack
} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";

const Features = () => {
  const { getTranslation } = useTranslationHelper();
  const accentColor = useColorModeValue('blue.400', 'blue.300');
  const textSecondary = useColorModeValue('gray.600', 'gray.400');

  return (
    <Box py={16} id="features">
      <Container maxW="container.lg">
        <VStack spacing={6} mb={12} textAlign="center">
          <Text
            fontSize="xl"
            fontWeight="semibold"
            color={accentColor}
            letterSpacing="wide"
          >
            {getTranslation("features.subtitle") || "Core Features"}
          </Text>
          <Heading
            as="h2"
            fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
            lineHeight="1.1"
            maxW={{ lg: '75%' }}
          >
            {getTranslation("features.title") ||
              "Bridge AI and Czech public infrastructure with powerful developer tools."}
          </Heading>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
          {[1, 2, 3].map((item) => (
            <Box
              key={item}
              textAlign={{ base: 'center', md: 'left' }}
              p={6}
              borderRadius="xl"
              _hover={{
                transform: 'translateY(-5px)',
                boxShadow: 'xl'
              }}
              transition="all 0.3s ease"
            >
              <Image
                src={`/assets/images/services/${item}.png`}
                alt={getTranslation(`features.item${item}.alt`) || ""}
                maxW={{ base: '75%', sm: '50%', md: '100%' }}
                mb={6}
                mx={{ base: 'auto', md: 0 }}
              />
              <Heading as="h4" size="lg" mb={4}>
                {getTranslation(`features.item${item}.title`) ||
                  (item === 1 ? "Transport API Layer" :
                   item === 2 ? "Unified Context Layer" :
                   "SDKs & AI Tooling")}
              </Heading>
              <Text fontSize="lg" mb={4} color={textSecondary}>
                {getTranslation(`features.item${item}.description`) ||
                  (item === 1 ? "Access real-time data from PID and IDS systems. Plan routes, resolve fuzzy stop names, and get accurate schedules." :
                   item === 2 ? "Normalize and unify Czech APIs into a shared schema. Power assistants, workflows, and semantic queries with ease." :
                   "Build faster with Python, JS, and FastMCP SDKs. Seamless integration with Claude Desktop and local LLMs.")}
              </Text>
              {/*<Link*/}
              {/*  href={`#${item === 1 ? 'transport' : item === 2 ? 'context' : 'sdk'}`}*/}
              {/*  color={accentColor}*/}
              {/*  fontWeight="bold"*/}
              {/*  borderBottom="2px"*/}
              {/*  _hover={{ textDecoration: 'none' }}*/}
              {/*>*/}
              {/*  {getTranslation(`features.item${item}.cta`) ||*/}
              {/*    (item === 1 ? "View Transport Tools →" :*/}
              {/*     item === 2 ? "Learn About Context Layer →" :*/}
              {/*     "Browse SDKs →")}*/}
              {/*</Link>*/}
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Features;