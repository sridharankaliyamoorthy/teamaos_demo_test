import {
    Avatar,
    Box,
    Flex,
    Icon,
    Menu,
    MenuButton,
    MenuItem,
    MenuList,
    Text,
    useColorModeValue,
} from "@chakra-ui/react";
import {Link} from "@tanstack/react-router";
import {FiLogOut, FiUser} from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import {useTranslationHelper} from "../../utils/translationHelper";

const UserMenu = () => {
    const {user: currentUser, logout} = useAuth();
    const {getTranslation, isTranslationsLoading} = useTranslationHelper();

    const bgHover = useColorModeValue("ui.secondary", "gray.600");
    const dangerColor = useColorModeValue("red.600", "red.300");

    if (isTranslationsLoading) return null;

    const handleLogout = async () => {
        await logout();
    };

    const displayName =
        currentUser?.full_name?.trim() || currentUser?.email || "User";

    return (
        <Menu>
            <MenuButton>
                <Flex align="center" gap={2}>
                    <Avatar
                        size="sm"
                        name={displayName}
                        src={currentUser?.avatar_url || ""}
                        bg="teal.500"
                    />
                    <Text
                        display={{ base: "none", md: "block" }}
                        fontSize="sm"
                        fontWeight="medium"
                        color="gray.700"
                        maxW="120px"
                        isTruncated
                    >
                        {displayName}
                    </Text>
                </Flex>
            </MenuButton>

            <MenuList>
                <MenuItem icon={<FiUser />} as={Link} to="/dashboard/settings">
                    {getTranslation("user_menu_my_profile")}
                </MenuItem>
                <MenuItem
                    icon={<FiLogOut />}
                    onClick={handleLogout}
                    fontWeight="medium"
                    color={dangerColor}
                >
                    {getTranslation("user_menu_log_out")}
                </MenuItem>
            </MenuList>
        </Menu>
    );
};


export default UserMenu;
