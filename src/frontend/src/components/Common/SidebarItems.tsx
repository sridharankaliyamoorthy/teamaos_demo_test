import {
  Box,
  Flex,
  Icon,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { FiHome, FiSettings, FiKey } from "react-icons/fi";
import type { UserPublic } from "../../client";
import { useTranslationHelper } from "../../utils/translationHelper";

interface SidebarItemsProps {
  onClose?: () => void;
}

const SidebarItems = ({ onClose }: SidebarItemsProps) => {
  const queryClient = useQueryClient();
  const { location } = useRouterState(); // to track active path

  const textColor = useColorModeValue("ui.dark", "ui.light");
  const bgHover = useColorModeValue("gray.100", "gray.700");
  const bgActive = useColorModeValue("gray.200", "gray.600");

  queryClient.getQueryData<UserPublic>(["currentUser"]);

  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const baseItems = [
    { icon: FiHome, titleKey: "sidebar_dashboard", path: "/dashboard" },
    { icon: FiKey, titleKey: "sidebar_api_keys", path: "/dashboard/api-keys" },
    { icon: FiSettings, titleKey: "sidebar_user_settings", path: "/dashboard/settings" },
  ];

  if (isTranslationsLoading) {
    return <Box p={4}>Loading translations...</Box>;
  }

  return (
    <Box>
      {baseItems.map(({ icon, titleKey, path }) => {
        const isActive = location.pathname === path;

        return (
          <Flex
            as={Link}
            to={path}
            key={titleKey}
            align="center"
            px={3}
            py={2}
            borderRadius="md"
            color={textColor}
            fontWeight="medium"
            onClick={onClose}
            bg={isActive ? bgActive : undefined}
            _hover={{ bg: bgHover }}
          >
            <Icon as={icon} fontSize="lg" mr={3} />
            <Text fontSize="sm">{getTranslation(titleKey)}</Text>
          </Flex>
        );
      })}
    </Box>
  );
};

export default SidebarItems;
