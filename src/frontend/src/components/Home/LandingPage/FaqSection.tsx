import { 
  Box, Flex, Heading, Text, Image, Accordion, AccordionItem,
  AccordionButton, AccordionPanel, AccordionIcon, UnorderedList,
  ListItem, Link, Container, useColorModeValue, VStack
} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";


const FaqSection = () => {
  const { getTranslation } = useTranslationHelper();
  const accentColor = useColorModeValue('blue.400', 'blue.300');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <Box py={16}>
      <Container maxW="container.lg">
        <Image
          src="/assets/images/offer/mcp-ui.png"
          alt={getTranslation("faq.image.alt") || "Assistant UI with edge-case response"}
          borderRadius="xl"
          boxShadow="xl"
          mb={12}
          w="100%"
          _hover={{ transform: 'scale(1.01)' }}
          transition="transform 0.3s ease"
        />

        <Flex direction={{ base: 'column', md: 'row' }} gap={12}>
          <Box flex={1}>
            <VStack spacing={6} align="start">
              <Heading
                as="h2"
                fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }}
                lineHeight="1.1"
              >
                {getTranslation("faq.title") || "Built for Developers, Designers & AI Platforms"}
              </Heading>
              <Text fontSize="lg" opacity={0.9}>
                {getTranslation("faq.description") ||
                  "Whether you're building a chatbot, an AI assistant, or a civic dashboard—CzechFabric gives you normalized APIs, intelligent context, and plug-and-play integration across the Czech digital stack."}
              </Text>
            </VStack>
          </Box>

          <Box flex={1}>
            <Accordion allowToggle>
              {[1, 2, 3].map((item) => (
                <AccordionItem
                  key={item}
                  borderColor={borderColor}
                  mb={4}
                  borderRadius="md"
                  overflow="hidden"
                >
                  <AccordionButton
                    py={4}
                    _hover={{ bg: 'rgba(0, 0, 0, 0.03)' }}
                    bg="rgba(0, 0, 0, 0.02)"
                  >
                    <Box flex="1" textAlign="left" fontSize="lg" fontWeight="medium">
                      {getTranslation(`faq.item${item}.question`) ||
                        (item === 1 ? "How does CzechFabric unify different APIs?" :
                         item === 2 ? "Can I plug this into my chatbot or app?" :
                         "What makes CzechFabric different?")}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4} fontSize="md">
                    {item === 2 ? (
                      <>
                        {getTranslation(`faq.item${item}.answer`) ||
                          "Absolutely. CzechFabric provides official SDKs in <strong>Python</strong> and <strong>JavaScript</strong> that let you easily connect to our MCP server, authorize users, call tools, and handle responses."}
                        <UnorderedList mt={4} spacing={2}>
                          {[1, 2, 3].map((point) => (
                            <ListItem key={point}>
                              {getTranslation(`faq.item${item}.point${point}`) ||
                                (point === 1 ? "🤖 LLM agents like Claude, GPT, or Ollama" :
                                 point === 2 ? "🌐 Custom chat apps or civic dashboards" :
                                 "🧩 Workflows via FastMCP or your own logic")}
                            </ListItem>
                          ))}
                        </UnorderedList>
                        <Text mt={4}>
                          {getTranslation("faq.cta") || "Want to try it?"}{' '}
                          <Link
                            href="#cta"
                            fontWeight="bold"
                            color={accentColor}
                            borderBottom="2px"
                          >
                            {getTranslation("faq.ctaLink") || "Request early SDK access →"}
                          </Link>
                        </Text>
                      </>
                    ) : (
                      <Text>
                        {getTranslation(`faq.item${item}.answer`) ||
                          (item === 1 ? "CzechFabric uses the MCP (Model Context Protocol) to turn fragmented Czech APIs into clean, AI-ready tools with consistent structure and context." :
                           "CzechFabric combines API unification with privacy-first design and local-first operation for civic applications.")}
                      </Text>
                    )}
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default FaqSection;