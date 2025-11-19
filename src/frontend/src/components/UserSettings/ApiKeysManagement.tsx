import {
  Container,
  Heading,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Box,
  Spinner,
  Center,
} from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";
import ApiKeysList from "../ApiKeys/ApiKeysList";
import ApiKeyCreate from "../ApiKeys/ApiKeyCreate";
import { useTranslationHelper } from "../../utils/translationHelper";

const apiKeyTabsConfig = [
  {
    key: "api_key_tab_list",
    component: ApiKeysList,
  },
  {
    key: "api_key_tab_create",
    component: ApiKeyCreate,
  },
];

export const Route = createFileRoute("/_layout/dashboard/api-keys")({
  component: ApiKeysManagementPage,
});

function ApiKeysManagementPage() {
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  if (isTranslationsLoading) {
    return (
      <Center py={10}>
        <Spinner size="lg" color="ui.main" />
      </Center>
    );
  }

  const finalTabs = apiKeyTabsConfig.map((tab) => ({
    ...tab,
    title: getTranslation(tab.key),
  }));

  return (
    <Container maxW="7xl" py={10}>
      <Heading size="lg" mb={6}>
        {getTranslation("api_key_management_heading")}
      </Heading>

      <Tabs variant="enclosed" colorScheme="teal" isLazy>
        <TabList>
          {finalTabs.map((tab, idx) => (
            <Tab key={idx}>{tab.title}</Tab>
          ))}
        </TabList>

        <TabPanels>
          {finalTabs.map(({ component: Component }, idx) => (
            <TabPanel key={idx} px={0}>
              <Box mt={4}>
                <Component />
              </Box>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Container>
  );
}

export default ApiKeysManagementPage;
