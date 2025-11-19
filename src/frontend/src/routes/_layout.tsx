// import {
//   Box,
//   Drawer,
//   DrawerContent,
//   DrawerOverlay,
//   Flex,
//   IconButton,
//   Spinner,
//   useDisclosure,
// } from "@chakra-ui/react";
// import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
// import { FiMenu } from "react-icons/fi";
//
// import Sidebar from "../components/Common/Sidebar";
// import UserMenu from "../components/Common/UserMenu";
// import useAuth, { isLoggedIn } from "../hooks/useAuth";
//
// export const Route = createFileRoute("/_layout")({
//   component: Layout,
//   beforeLoad: async () => {
//     if (!isLoggedIn()) {
//       throw redirect({ to: "/auth/login" });
//     }
//   },
// });
//
// function Layout() {
//   const { isLoading } = useAuth();
//   const { isOpen, onOpen, onClose } = useDisclosure();
//
//   return (
//     <Flex direction="column" minH="100vh">
//       {/* Topbar for Mobile */}
//       <Flex
//         display={{ base: "flex", md: "none" }}
//         as="nav"
//         align="center"
//         justify="space-between"
//         px={4}
//         py={3}
//         borderBottom="1px solid"
//         borderColor="gray.200"
//         bg="white"
//         zIndex="sticky"
//       >
//         <IconButton
//           icon={<FiMenu />}
//           aria-label="Open sidebar"
//           onClick={onOpen}
//           variant="ghost"
//         />
//         <UserMenu />
//       </Flex>
//
//       {/* Topbar for Desktop */}
//       <Flex
//         display={{ base: "none", md: "flex" }}
//         justify="flex-end"
//         align="center"
//         px={6}
//         py={4}
//         borderBottom="1px solid"
//         borderColor="gray.200"
//         bg="white"
//         position="sticky"
//         top="0"
//         zIndex="docked"
//       >
//         <UserMenu />
//       </Flex>
//
//       <Flex flex="1" direction={{ base: "column", md: "row" }}>
//         {/* Desktop Sidebar */}
//         <Sidebar />
//
//         {/* Mobile Sidebar Drawer */}
//         <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
//           <DrawerOverlay />
//           <DrawerContent maxW="250px" bg="white">
//             <Sidebar isMobileDrawer onClose={onClose} />
//           </DrawerContent>
//         </Drawer>
//
//         {/* Main Content */}
//         <Box flex="1" w="full" p={{ base: 4, md: 6 }}>
//           {isLoading ? (
//             <Flex justify="center" align="center" minH="70vh">
//               <Spinner size="xl" color="ui.main" />
//             </Flex>
//           ) : (
//             <Outlet />
//           )}
//         </Box>
//       </Flex>
//     </Flex>
//   );
// }
//
// export default Layout;
import {
  Box,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  Flex,
  IconButton,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import { FiMenu } from "react-icons/fi";

import Sidebar from "../components/Common/Sidebar";
import UserMenu from "../components/Common/UserMenu";
import useAuth, { isLoggedIn } from "../hooks/useAuth";


export const Route = createFileRoute("/_layout")({
  component: Layout,
  beforeLoad: async () => {
    if (!isLoggedIn()) {
      throw redirect({ to: "/auth/login" });
    }
  },
});

function Layout() {
  const { isLoading } = useAuth();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Flex direction="column" minH="100vh">
      {/* Topbar for Mobile */}
      <Flex
        display={{ base: "flex", md: "none" }}
        as="nav"
        align="center"
        justify="space-between"
        px={4}
        py={3}
        borderBottom="1px solid"
        borderColor="gray.200"
        bg="white"
        zIndex="sticky"
      >
        <IconButton
          icon={<FiMenu />}
          aria-label="Open sidebar"
          onClick={onOpen}
          variant="ghost"
        />
        <UserMenu />
      </Flex>

      {/* Topbar for Desktop */}
      <Flex
        display={{ base: "none", md: "flex" }}
        justify="flex-end"
        align="center"
        px={6}
        py={4}
        borderBottom="1px solid"
        borderColor="gray.200"
        bg="white"
        position="sticky"
        top="0"
        zIndex="docked"
      >
        <UserMenu />
      </Flex>

      <Flex flex="1" direction={{ base: "column", md: "row" }}>
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Mobile Sidebar Drawer */}
        <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
          <DrawerOverlay />
          <DrawerContent maxW="250px" bg="white">
            <Sidebar isMobileDrawer onClose={onClose} />
          </DrawerContent>
        </Drawer>

        {/* Main Content */}
        <Box
          flex="1"
          w="full"
          p={{ base: 4, md: 6 }}
          pb={{ base: 20, md: 6 }} // Add padding bottom to prevent footer overlap
        >
          {isLoading ? (
            <Flex justify="center" align="center" minH="70vh">
              <Spinner size="xl" color="ui.main" />
            </Flex>
          ) : (
            <Outlet />
          )}
        </Box>
      </Flex>


    </Flex>
  );
}

export default Layout;