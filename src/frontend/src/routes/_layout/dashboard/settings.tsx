import {
  Box,
  Container,
  Heading,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useBreakpointValue,
} from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";
import { useTranslationHelper } from "../../../utils/translationHelper";

import Appearance from "../../../components/UserSettings/Appearance";
import ChangePassword from "../../../components/UserSettings/ChangePassword";
import DeleteAccount from "../../../components/UserSettings/DeleteAccount";
import UserInformation from "../../../components/UserSettings/UserInformation";

const tabsConfig = [
  { title: "My Profile", key: "settings_my_profile", component: UserInformation },
  { title: "Password", key: "settings_password", component: ChangePassword },
  { title: "Appearance", key: "settings_appearance", component: Appearance },
  { title: "Danger Zone", key: "settings_danger_zone", component: DeleteAccount },
];

export const Route = createFileRoute("/_layout/dashboard/settings")({
  component: UserSettings,
});

function UserSettings() {
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();
  const tabSize = useBreakpointValue({ base: "sm", md: "md" });

  if (isTranslationsLoading) {
    return <p>Loading translations...</p>;
  }

  const finalTabs = tabsConfig.map((tab) => ({
    ...tab,
    title: getTranslation(tab.key),
  }));

  return (
    <Container maxW="container.lg" py={{ base: 8, md: 12 }}>
      <Heading
        size="lg"
        mb={6}
        textAlign={{ base: "center", md: "left" }}
        fontWeight="bold"
      >
        {getTranslation("settings_user_settings")}
      </Heading>

      <Box overflowX="auto">
        <Tabs
          variant="enclosed"
          size={tabSize}
          isLazy
          colorScheme="teal"
          orientation="horizontal"
        >
          <TabList gap={{ base: 1, md: 2 }} flexWrap="wrap">
            {finalTabs.map((tab, index) => (
              <Tab key={index} whiteSpace="nowrap">
                {tab.title}
              </Tab>
            ))}
          </TabList>

          <TabPanels>
            {finalTabs.map(({ component: Component }, index) => (
              <TabPanel key={index} px={0}>
                <Component />
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Box>
    </Container>
  );
}

export default UserSettings;
