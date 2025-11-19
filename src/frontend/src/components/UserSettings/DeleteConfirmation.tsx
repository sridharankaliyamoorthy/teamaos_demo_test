import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { useForm } from "react-hook-form";

import { CoreUserProfileService } from "../../client";
import useAuth from "../../hooks/useAuth";
import useCustomToast from "../../hooks/useCustomToast";
import { handleError } from "../../utils";
import { useTranslationHelper } from "../../utils/translationHelper";

interface DeleteProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeleteConfirmation = ({ isOpen, onClose }: DeleteProps) => {
  const { logout } = useAuth();
  const queryClient = useQueryClient();
  const toast = useCustomToast();
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const mutation = useMutation({
    mutationFn: () => CoreUserProfileService.deleteCurrentUser(),
    onSuccess: () => {
      toast(
        getTranslation("delete_account_success_title"),
        getTranslation("delete_account_success_message"),
        "success"
      );
      logout();
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      onClose();
    },
    onError: (err) => handleError(err, toast),
  });

  const onSubmit = () => mutation.mutate();

  if (isTranslationsLoading) return <p>Loading translations...</p>;

  return (
    <AlertDialog
      isOpen={isOpen}
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      size={{ base: "sm", md: "md" }}
      isCentered
    >
      <AlertDialogOverlay>
        <AlertDialogContent as="form" onSubmit={handleSubmit(onSubmit)}>
          <AlertDialogHeader>
            {getTranslation("delete_confirmation_header")}
          </AlertDialogHeader>
          <AlertDialogBody>
            {getTranslation("delete_confirmation_body")}
          </AlertDialogBody>
          <AlertDialogFooter gap={3}>
            <Button
              colorScheme="red"
              type="submit"
              isLoading={isSubmitting}
              data-testid="confirm-delete"
            >
              {getTranslation("delete_confirmation_button_confirm")}
            </Button>
            <Button
              ref={cancelRef}
              onClick={onClose}
              isDisabled={isSubmitting}
              variant="outline"
            >
              {getTranslation("delete_confirmation_button_cancel")}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
};

export default DeleteConfirmation;
