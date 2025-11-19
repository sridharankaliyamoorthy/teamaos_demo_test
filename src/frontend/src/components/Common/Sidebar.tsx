import {
  Box,
  Flex,
  Image,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { FiLogOut } from "react-icons/fi";
import { useTranslationHelper } from "../../utils/translationHelper";
import SidebarItems from "./SidebarItems";
import useAuth from "../../hooks/useAuth";
import Logo from "/assets/images/logos/czfb_logo.svg";

interface SidebarProps {
  isMobileDrawer?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isMobileDrawer = false, onClose }: SidebarProps) => {
  const bgColor = useColorModeValue("ui.light", "ui.dark");
  const textColor = useColorModeValue("ui.dark", "ui.light");
  const secBgColor = useColorModeValue("ui.secondary", "ui.darkSlate");

  const { user: currentUser, logout } = useAuth();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  if (isTranslationsLoading) return <p>Loading translations...</p>;

  const handleLogout = async () => {
    await logout();
  };

  const content = (
    <Flex flexDir="column" justify="space-between" h="full">
      <Box>
        <Image src={Logo} alt="Logo" w="160px" mx="auto" mb={6} />
        <SidebarItems onClose={onClose} />
        <Flex
          as="button"
          onClick={handleLogout}
          mt={6}
          px={3}
          py={2}
          fontWeight="medium"
          align="center"
          color="red.500"
          _hover={{ bg: "red.50", rounded: "md" }}
        >
          <FiLogOut />
          <Text ml={2}>{getTranslation("sidebar_logout")}</Text>
        </Flex>
      </Box>
      {currentUser?.email && (
        <Text
          color={textColor}
          fontSize="xs"
          mt={6}
          textAlign="center"
          noOfLines={2}
        >
          {getTranslation("sidebar_logged_in_as")} {currentUser.email}
        </Text>
      )}
    </Flex>
  );

  return isMobileDrawer ? (
    <Box p={4}>{content}</Box>
  ) : (
    <Box
      display={{ base: "none", md: "flex" }}
      bg={bgColor}
      w="250px"
      h="100vh"
      position="sticky"
      top="0"
      p={4}
    >
      <Flex
        flexDir="column"
        justify="space-between"
        w="full"
        bg={secBgColor}
        p={4}
        borderRadius="xl"
      >
        {content}
      </Flex>
    </Box>
  );
};

export default Sidebar;
