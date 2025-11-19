import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import React from "react";
import { useForm } from "react-hook-form";

import useCustomToast from "../../hooks/useCustomToast";
import { useTranslationHelper } from "../../utils/translationHelper";

interface DeleteProps {
  type: string; // Accept any entity name, not just "User"
  id: string;
  isOpen: boolean;
  onClose: () => void;
}

const Delete = ({ type, id, isOpen, onClose }: DeleteProps) => {
  const showToast = useCustomToast();
  const cancelRef = React.useRef<HTMLButtonElement | null>(null);
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const { handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = async () => {
    showToast(
      getTranslation("feature_not_available_title") || "Not Available",
      getTranslation("feature_not_available_body").replace("{feature}", `${type} deletion`) ||
        `The deletion feature for ${type} is currently disabled.`,
      "warning"
    );
    onClose();
  };

  const entity = type?.toLowerCase?.() || "item";

  const headerText = getTranslation("delete_alert_header").replace("{type}", type);
  const isUser = entity === "user";
  const userWarning = isUser ? getTranslation("delete_alert_user_warning") + " " : "";
  const confirmationText = getTranslation("delete_alert_confirmation");
  const fullBodyText = userWarning + confirmationText;

  return (
    <AlertDialog
      isOpen={isOpen}
      onClose={onClose}
      leastDestructiveRef={cancelRef}
      size={{ base: "sm", md: "md" }}
      isCentered
    >
      <AlertDialogOverlay>
        <AlertDialogContent as="form" onSubmit={handleSubmit(onSubmit)}>
          <AlertDialogHeader>{headerText}</AlertDialogHeader>
          <AlertDialogBody>{isTranslationsLoading ? "..." : fullBodyText}</AlertDialogBody>
          <AlertDialogFooter gap={3}>
            <Button colorScheme="red" type="submit" isLoading={isSubmitting}>
              {getTranslation("delete_button")}
            </Button>
            <Button ref={cancelRef} onClick={onClose} isDisabled={isSubmitting}>
              {getTranslation("cancel_button")}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
};

export default Delete;
