import {
  Box,
  Button,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  Spinner,
  Center,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserApiKeysService } from "../../client";
import useCustomToast from "../../hooks/useCustomToast";
import { useTranslationHelper } from "../../utils/translationHelper";

const ApiKeysList = () => {
  const toast = useCustomToast();
  const queryClient = useQueryClient();
  const { getTranslation, isTranslationsLoading } = useTranslationHelper();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["apiKeys"],
    queryFn: () => UserApiKeysService.listMyApiKeys(),
  });

  const revokeKeyMutation = useMutation({
    mutationFn: (id: string) =>
      UserApiKeysService.revokeMyApiKey({ id }),
    onSuccess: () => {
      toast(
        getTranslation("api_key_revoke_success"),
        getTranslation("api_key_revoke_success_desc"),
        "info"
      );
      queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
    onError: () => {
      toast(
        getTranslation("error_title"),
        getTranslation("api_key_revoke_failed"),
        "error"
      );
    },
  });

  const sortedKeys = [...(data?.items || [])].sort(
    (a, b) => Number(a.revoked) - Number(b.revoked)
  );

  const tableBorder = useColorModeValue("gray.200", "gray.700");

  if (isLoading || isTranslationsLoading) {
    return (
      <Center py={6}>
        <Spinner size="lg" color="ui.main" />
      </Center>
    );
  }

  if (isError) {
    return (
      <Text color="red.500" textAlign="center" mt={4}>
        {getTranslation("api_key_list_error")}
      </Text>
    );
  }

  if (!sortedKeys.length) {
    return (
      <Text color="gray.500" textAlign="center" mt={6}>
        {getTranslation("api_key_list_empty")}
      </Text>
    );
  }

  return (
    <Box overflowX="auto" border="1px solid" borderColor={tableBorder} rounded="md" mt={4}>
      <Table variant="simple" size="md">
        <Thead bg="ui.secondary">
          <Tr>
            <Th>{getTranslation("field_created_at")}</Th>
            <Th>{getTranslation("field_expires_at")}</Th>
            <Th>{getTranslation("field_usage_count")}</Th>
            <Th>{getTranslation("field_revoked")}</Th>
            <Th>{getTranslation("field_actions")}</Th>
          </Tr>
        </Thead>
        <Tbody>
          {sortedKeys.map((key) => (
            <Tr key={key.id}>
              <Td>{new Date(key.created_at).toLocaleString()}</Td>
              <Td>
                {key.expires_at
                  ? new Date(key.expires_at).toLocaleString()
                  : getTranslation("never")}
              </Td>
              <Td>{key.usage_count}</Td>
              <Td color={key.revoked ? "red.500" : "green.600"}>
                {key.revoked ? getTranslation("yes") : getTranslation("no")}
              </Td>
              <Td>
                <Button
                  size="sm"
                  variant="outline"
                  colorScheme="red"
                  isDisabled={key.revoked || revokeKeyMutation.isPending}
                  onClick={() => revokeKeyMutation.mutate(key.id)}
                >
                  {getTranslation("button_revoke")}
                </Button>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};

export default ApiKeysList;
