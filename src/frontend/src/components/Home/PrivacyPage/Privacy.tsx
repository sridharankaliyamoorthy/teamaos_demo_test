// pages/privacy.tsx
import {Box, Heading, Text, List, ListItem, VStack} from '@chakra-ui/react';
import Navbar from "../Navbar";
import {LegalLayout} from "../../Common/Legal/LegalLayout";
import Footer from "../Footer";
import {useTranslationHelper} from "../../../utils/translationHelper.ts";

const Privacy = () => {
    const {getTranslation} = useTranslationHelper();

    return (
        <Box>

            <LegalLayout
                title={getTranslation("privacy_title")}
                lastUpdated="June 15, 2023"
            >
                <VStack spacing={6} align="stretch">
                    <Text>{getTranslation("privacy_intro")}</Text>

                    <Heading as="h2" size="lg">
                        {getTranslation("privacy_info_collection_heading") || "Information We Collect"}
                    </Heading>
                    <Text>{getTranslation("privacy_info_collection")}</Text>

                    <Heading as="h2" size="lg">
                        {getTranslation("privacy_info_usage_heading") || "How We Use Your Information"}
                    </Heading>
                    <Text>{getTranslation("privacy_info_usage")}</Text>
                    <List spacing={2} pl={5}>
                        <ListItem>• {getTranslation("privacy_info_usage_point1") || "To provide and maintain our service"}</ListItem>
                        <ListItem>• {getTranslation("privacy_info_usage_point2") || "To notify you about changes to our service"}</ListItem>
                        <ListItem>• {getTranslation("privacy_info_usage_point3") || "To allow you to participate in interactive features of our service"}</ListItem>
                        <ListItem>• {getTranslation("privacy_info_usage_point4") || "To provide customer support"}</ListItem>
                        <ListItem>• {getTranslation("privacy_info_usage_point5") || "To gather analysis or valuable information so that we can improve our service"}</ListItem>
                    </List>

                    <Heading as="h2" size="lg">
                        {getTranslation("privacy_data_security_heading") || "Data Security"}
                    </Heading>
                    <Text>{getTranslation("privacy_data_security")}</Text>

                    <Heading as="h2" size="lg">
                        {getTranslation("privacy_changes_heading") || "Changes to This Policy"}
                    </Heading>
                    <Text>{getTranslation("privacy_changes")}</Text>

                    <Heading as="h2" size="lg">
                        {getTranslation("privacy_contact_heading") || "Contact Us"}
                    </Heading>
                    <Text>{getTranslation("privacy_contact")}</Text>
                </VStack>
            </LegalLayout>

        </Box>
    );
};

export default Privacy;