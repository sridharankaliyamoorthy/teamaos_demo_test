import {
    Badge,
    Container,
    Heading,
    Radio,
    RadioGroup,
    Stack,
    useColorMode,
    useColorModeValue,
    Text,
} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import {useTranslationHelper} from "../../utils/translationHelper";

const Appearance = () => {
    const {colorMode, setColorMode} = useColorMode();
    const [selectedMode, setSelectedMode] = useState<string>(colorMode);

    const {getTranslation, isTranslationsLoading} = useTranslationHelper();

    const textColor = useColorModeValue("gray.700", "gray.200");

    useEffect(() => {
        if (["light", "dark", "system"].includes(selectedMode)) {
            setColorMode(selectedMode);
        }
    }, [selectedMode, setColorMode]);

    if (isTranslationsLoading) {
        return <Text>{getTranslation("loading")}</Text>;
    }


    return (
        <Container maxW="full" py={6}>
            <Heading size="md" mb={4}>
                {getTranslation("appearance_heading")}
            </Heading>
            <RadioGroup onChange={setSelectedMode} value={selectedMode}>
                <Stack spacing={3}>
                    <Radio value="light" colorScheme="teal">
                        {getTranslation("appearance_light_mode")}
                        {colorMode === "light" && (
                            <Badge ml={2} colorScheme="teal">
                                {getTranslation("appearance_default_badge")}
                            </Badge>
                        )}
                    </Radio>
                    <Radio value="dark" colorScheme="teal">
                        {getTranslation("appearance_dark_mode")}
                        {colorMode === "dark" && (
                            <Badge ml={2} colorScheme="teal">
                                {getTranslation("appearance_default_badge")}
                            </Badge>
                        )}
                    </Radio>
                    <Radio value="system" colorScheme="teal">
                        {getTranslation("appearance_system_default")}
                        {selectedMode === "system" && (
                            <Badge ml={2} colorScheme="teal">
                                {getTranslation("appearance_default_badge")}
                            </Badge>
                        )}
                    </Radio>

                </Stack>
            </RadioGroup>
        </Container>
    );
};

export default Appearance;
