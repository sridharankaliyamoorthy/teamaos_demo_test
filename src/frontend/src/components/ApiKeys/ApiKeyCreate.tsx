import {
  Box,
  Button,
  Text,
  useDisclosure,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  IconButton,
  useColorModeValue,
} from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { FiClipboard } from "react-icons/fi";
import { UserApiKeysService } from "../../client";
import useCustomToast from "../../hooks/useCustomToast";
import { useTranslationHelper } from "../../utils/translationHelper";
import useAuth from "../../hooks/useAuth";

const ApiKeyCreate = () => {
  const { user: currentUser } = useAuth();
  const toast = useCustomToast();
  const queryClient = useQueryClient();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();
  const [newApiKey, setNewApiKey] = useState<string | null>(null);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  const createKeyMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser?.id) throw new Error("User ID is missing.");
      return UserApiKeysService.createMyApiKey({
        requestBody: { user_id: currentUser.id },
      });
    },
    onSuccess: (data) => {
      setNewApiKey(data.key);
      toast(
        getTranslation("api_key_create_success"),
        getTranslation("api_key_create_success_desc"),
        "success"
      );
      onOpen();
      queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
    onError: () => {
      toast("Error", "Failed to create API key.", "error");
    },
  });

  const handleCopy = async () => {
    if (newApiKey) {
      try {
        await navigator.clipboard.writeText(newApiKey);
        toast(
          getTranslation("copied_to_clipboard"),
          getTranslation("copied_to_clipboard_desc"),
          "success"
        );
      } catch {
        toast("Clipboard Error", "Failed to copy the key.", "error");
      }
    }
  };

  if (isTranslationsLoading || !currentUser?.id) {
    return <Text fontSize="sm">Loading...</Text>;
  }

  const boxBorderColor = useColorModeValue("gray.300", "gray.600");

  return (
    <Box>
      <Button
        onClick={() => createKeyMutation.mutate()}
        isLoading={createKeyMutation.isPending}
        colorScheme="teal"
      >
        {getTranslation("button_create_key")}
      </Button>

      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
        isCentered
        size={{ base: "xs", md: "md" }}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              {getTranslation("modal_key_created_title")}
            </AlertDialogHeader>

            <AlertDialogBody>
              <Text fontSize="sm" color="red.500" mb={2}>
                {getTranslation("modal_key_created_warning")}
              </Text>

              <Box
                mt={2}
                p={3}
                border="1px solid"
                borderColor={boxBorderColor}
                borderRadius="md"
                fontFamily="mono"
                fontSize="sm"
                wordBreak="break-word"
                overflowX="auto"
                bg="gray.50"
              >
                {newApiKey}
              </Box>
            </AlertDialogBody>

            <AlertDialogFooter gap={2} flexWrap="wrap">
              <IconButton
                icon={<FiClipboard />}
                aria-label={getTranslation("button_copy")}
                title={getTranslation("button_copy")}
                onClick={handleCopy}
                colorScheme="blue"
                variant="outline"
              />
              <Button ref={cancelRef} onClick={onClose}>
                {getTranslation("button_close")}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
};

export default ApiKeyCreate;
