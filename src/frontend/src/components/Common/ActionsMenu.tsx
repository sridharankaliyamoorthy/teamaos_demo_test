import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useDisclosure,
} from "@chakra-ui/react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiEdit, FiTrash } from "react-icons/fi";

import type { UserPublic } from "../../client";
// @ts-ignore
import EditUser from "../Admin/EditUser";
import Delete from "./DeleteAlert";
import { useTranslationHelper } from "../../utils/translationHelper";

interface ActionsMenuProps {
  type: "User" | string;
  value: UserPublic;
  disabled?: boolean;
}

const ActionsMenu = ({ type, value, disabled }: ActionsMenuProps) => {
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();

  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  // Safe fallbacks
  const typeLabel = type || "Item";
  const editText = `${getTranslation("actions_menu_edit") || "Edit"} ${typeLabel}`;
  const deleteText = `${getTranslation("actions_menu_delete") || "Delete"} ${typeLabel}`;

  return (
    <>
      <Menu>
        <MenuButton
          isDisabled={disabled}
          as={Button}
          rightIcon={<BsThreeDotsVertical />}
          variant="unstyled"
          aria-label="Actions"
        />
        <MenuList>
          <MenuItem onClick={editModal.onOpen} icon={<FiEdit fontSize="16px" />}>
            {editText}
          </MenuItem>
          <MenuItem
            onClick={deleteModal.onOpen}
            icon={<FiTrash fontSize="16px" />}
            color="red.500"
          >
            {deleteText}
          </MenuItem>
        </MenuList>
      </Menu>

      {/* Conditionally render modals */}
      {type === "User" && (
        <EditUser
          user={value as UserPublic}
          isOpen={editModal.isOpen}
          onClose={editModal.onClose}
        />
      )}
      <Delete
        type={type}
        id={value.id}
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
      />
    </>
  );
};

export default ActionsMenu;
