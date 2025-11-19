// import { Box, Flex, Text, Icon, CloseButton, Link } from "@chakra-ui/react";
// import { useEffect, useState } from "react";
// import { FiZap } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTranslationHelper } from "../../utils/translationHelper";
//
// interface Announcement {
//   id: string;
//   message?: string;
//   translationKey?: string;
//   link?: string;
// }
//
// interface DynamicAnnouncementBannerProps {
//   announcements: Announcement[];
//   rotateInterval?: number;      // in ms (default 8000)
//   redisplayAfterDays?: number;  // in days (default 7)
// }
//
// const STORAGE_KEY = "czechfabric_dismissed_announcements";
// const MotionBox = motion(Box);
//
// const getDismissedMap = (): Record<string, number> =>
//   JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
//
// const saveDismissedMap = (map: Record<string, number>) =>
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
//
// const DynamicAnnouncementBanner = ({
//   announcements,
//   rotateInterval = 8000,
//   redisplayAfterDays = 7,
// }: DynamicAnnouncementBannerProps) => {
//   const { getTranslation } = useTranslationHelper();
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [visibleAnnouncements, setVisibleAnnouncements] = useState<Announcement[]>([]);
//
//   useEffect(() => {
//     const now = Date.now();
//     const dismissedMap = getDismissedMap();
//     const redisplayMs = redisplayAfterDays * 86400000;
//
//     const filtered = announcements.filter(a => {
//       const dismissedAt = dismissedMap[a.id];
//       return !dismissedAt || now - dismissedAt > redisplayMs;
//     });
//
//     setVisibleAnnouncements(filtered);
//   }, [announcements, redisplayAfterDays]);
//
//   useEffect(() => {
//     if (visibleAnnouncements.length <= 1) return;
//     const interval = setInterval(() => {
//       setCurrentIndex(i => (i + 1) % visibleAnnouncements.length);
//     }, rotateInterval);
//     return () => clearInterval(interval);
//   }, [visibleAnnouncements, rotateInterval]);
//
//   const handleClose = (id: string) => {
//     const dismissedMap = getDismissedMap();
//     dismissedMap[id] = Date.now();
//     saveDismissedMap(dismissedMap);
//     setVisibleAnnouncements(prev => prev.filter(a => a.id !== id));
//   };
//
//   const current = visibleAnnouncements[currentIndex];
//   if (!current) return null;
//
//   const message = current.translationKey
//     ? getTranslation(current.translationKey)
//     : current.message;
//
//   return (
//     <AnimatePresence mode="wait">
//       <MotionBox
//         key={current.id}
//         bg="green.600"
//         color="white"
//         px={{ base: 4, md: 8 }}
//         py={3}
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: 10 }}
//         transition={{ duration: 0.4 }}
//         position="relative"
//       >
//         <Flex align="center" justify="space-between">
//           <Flex align="center" gap={2}>
//             <Icon as={FiZap} boxSize={5} />
//             <Text fontSize="sm" fontWeight="medium">
//               {current.link ? (
//                 <Link href={current.link} isExternal textDecor="underline">
//                   {message}
//                 </Link>
//               ) : (
//                 message
//               )}
//             </Text>
//           </Flex>
//           <CloseButton color="whiteAlpha.800" onClick={() => handleClose(current.id)} />
//         </Flex>
//       </MotionBox>
//     </AnimatePresence>
//   );
// };
//
// export default DynamicAnnouncementBanner;
import {Box, Flex, Text, Icon, CloseButton, Link, Button} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import {FiZap} from "react-icons/fi";
import {motion, AnimatePresence} from "framer-motion";
import {useTranslationHelper} from "../../utils/translationHelper";

interface Announcement {
    id: string;
    message?: string;
    translationKey?: string;
    link?: string;
}

interface DynamicAnnouncementBannerProps {
    announcements: Announcement[];
    rotateInterval?: number;
    redisplayAfterDays?: number;
}

const STORAGE_KEY = "czechfabric_dismissed_announcements";
const MotionBox = motion(Box);

const getDismissedMap = (): Record<string, number> =>
    JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

const saveDismissedMap = (map: Record<string, number>) =>
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));

const DynamicAnnouncementBanner = ({
                                       announcements,
                                       rotateInterval = 8000,
                                       redisplayAfterDays = 7,
                                   }: DynamicAnnouncementBannerProps) => {
    const {getTranslation} = useTranslationHelper();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleAnnouncements, setVisibleAnnouncements] = useState<Announcement[]>([]);

    useEffect(() => {
        const now = Date.now();
        const dismissedMap = getDismissedMap();
        const redisplayMs = redisplayAfterDays * 86400000;

        const filtered = announcements.filter(a => {
            const dismissedAt = dismissedMap[a.id];
            return !dismissedAt || now - dismissedAt > redisplayMs;
        });

        setVisibleAnnouncements(filtered);
    }, [announcements, redisplayAfterDays]);

    useEffect(() => {
        if (visibleAnnouncements.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex(i => (i + 1) % visibleAnnouncements.length);
        }, rotateInterval);
        return () => clearInterval(interval);
    }, [visibleAnnouncements, rotateInterval]);

    const handleClose = (id: string) => {
        const dismissedMap = getDismissedMap();
        dismissedMap[id] = Date.now();
        saveDismissedMap(dismissedMap);
        setVisibleAnnouncements(prev => prev.filter(a => a.id !== id));
    };

    const current = visibleAnnouncements[currentIndex];
    if (!current) return null;

    const message = current.translationKey
        ? getTranslation(current.translationKey)
        : current.message;

    return (
        <AnimatePresence mode="wait">
            <MotionBox
                key={current.id}
                bg="blue.600"
                color="white"
                px={{base: 4, md: 8}}
                py={3}
                initial={{opacity: 0, y: -10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: 10}}
                transition={{duration: 0.4}}
                position="relative"
            >
                <Flex direction={{base: "column", md: "row"}} align="center" justify="space-between" gap={2}>
                    <Flex align="center" gap={2}>
                        <Icon as={FiZap} boxSize={5}/>
                        <Text fontSize="sm" fontWeight="medium">
                            {message}
                        </Text>
                    </Flex>

                    <Flex align="center" gap={3}>
                        {current.link && (
                            <Button
                                as="a"
                                href={current.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="sm"
                                variant="outline"
                                colorScheme="whiteAlpha"
                            >
                                Try Now
                            </Button>
                        )}
                        <CloseButton color="whiteAlpha.800" onClick={() => handleClose(current.id)}/>
                    </Flex>
                </Flex>
            </MotionBox>
        </AnimatePresence>
    );
};

export default DynamicAnnouncementBanner;
