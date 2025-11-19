// src/components/Common/LanguageSwitcher.tsx
import {
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Button,
    HStack,
    Text,
} from "@chakra-ui/react";
import {ChevronDownIcon} from "@chakra-ui/icons";
import {useTranslationHelper} from "../../utils/translationHelper";

const LanguageSwitcher = () => {
    const {language, setLanguage} = useTranslationHelper();

    const LANGUAGES = [
        {code: "en", label: "English", emoji: "🇺🇸"},
        {code: "cs", label: "Čeština", emoji: "🇨🇿"},
    ];

    const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

    return (
        <Menu>
            <MenuButton as={Button} size="sm" variant="outline" rightIcon={<ChevronDownIcon/>}>
                <HStack>
                    <Text>{current.emoji}</Text>
                    <Text>{current.label}</Text>
                </HStack>
            </MenuButton>
            <MenuList>
                {LANGUAGES.map((lang) => (
                    <MenuItem key={lang.code} onClick={() => setLanguage(lang.code)}>
                        <HStack>
                            <Text>{lang.emoji}</Text>
                            <Text>{lang.label}</Text>
                        </HStack>
                    </MenuItem>
                ))}
            </MenuList>
        </Menu>
    );
};

export default LanguageSwitcher;
