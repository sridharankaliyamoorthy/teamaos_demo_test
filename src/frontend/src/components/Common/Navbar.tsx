import type { ComponentType, ElementType } from "react";
import {
  Button,
  Flex,
  Icon,
  useDisclosure,
  useColorModeValue,
} from "@chakra-ui/react";
import { FaPlus } from "react-icons/fa";

interface NavbarProps {
  type: string;
  addModalAs: ComponentType<{ isOpen: boolean; onClose: () => void }> | ElementType;
}

const Navbar = ({ type, addModalAs }: NavbarProps) => {
  const addModal = useDisclosure();
  const AddModal = addModalAs;

  const bg = useColorModeValue("white", "gray.800");

  return (
    <>
      <Flex
        py={6}
        px={{ base: 4, md: 6 }}
        gap={4}
        align="center"
        justify="space-between"
        bg={bg}
        borderRadius="lg"
        shadow="sm"
        wrap="wrap"
      >
        {/* You can enable this block later when search is implemented */}
        {/* <InputGroup w={{ base: "full", md: "auto" }}>
          <InputLeftElement pointerEvents="none">
            <Icon as={FaSearch} color="ui.dim" />
          </InputLeftElement>
          <Input
            type="text"
            placeholder="Search"
            fontSize={{ base: "sm", md: "md" }}
            borderRadius="md"
          />
        </InputGroup> */}

        <Button
          variant="solid"
          colorScheme="teal"
          size="sm"
          fontWeight="semibold"
          leftIcon={<Icon as={FaPlus} />}
          onClick={addModal.onOpen}
        >
          Add {type}
        </Button>
      </Flex>

      <AddModal isOpen={addModal.isOpen} onClose={addModal.onClose} />
    </>
  );
};

export default Navbar;
