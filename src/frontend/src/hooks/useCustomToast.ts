// src/hooks/useCustomToast.ts
import {useToast} from "@chakra-ui/react";
import {useCallback} from "react";

const useCustomToast = () => {
  const toast = useToast();

  return useCallback(
      (
          title: string,
          description: string,
          status: "success" | "error" | "warning" | "info"
      ) => {
        toast({
          title,
          description,
          status,
          duration: 5000,
          isClosable: true,
          position: "bottom-right",
          variant: "subtle",
        });
      },
      [toast]
  );
};

export default useCustomToast;
