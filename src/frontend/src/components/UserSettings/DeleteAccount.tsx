import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import DeleteConfirmation from "./DeleteConfirmation";
import { useTranslationHelper } from "../../utils/translationHelper";

const DeleteAccount = () => {
  const confirmationModal = useDisclosure();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  if (isTranslationsLoading) return <Text>Loading translations...</Text>;

  return (
    <Container maxW="full" py={6}>
      <VStack align="start" spacing={4} w={{ base: "full", md: "50%" }}>
        <Heading size="sm">{getTranslation("delete_account_heading")}</Heading>
        <Text>{getTranslation("delete_account_text")}</Text>

        <Box>
          <Button
            variant="solid"
            colorScheme="red"
            onClick={confirmationModal.onOpen}
          >
            {getTranslation("delete_account_button")}
          </Button>
        </Box>
      </VStack>

      <DeleteConfirmation
        isOpen={confirmationModal.isOpen}
        onClose={confirmationModal.onClose}
      />
    </Container>
  );
};

export default DeleteAccount;
