import {Box, Heading, Text, List, ListItem, VStack} from '@chakra-ui/react';
import {useTranslationHelper} from "../../../utils/translationHelper";
import {LegalLayout} from "../../Common/Legal/LegalLayout";

const Terms = () => {
    const {getTranslation} = useTranslationHelper();

    return (
        <Box>

            <LegalLayout
                title={getTranslation("terms_title") || "Terms of Service"}
                lastUpdated={getTranslation("terms_last_updated") || "June 15, 2023"}
            >
                <VStack spacing={6} align="stretch">
                    <Text>
                        {getTranslation("terms_intro") ||
                            "Welcome to CzechFabric! These Terms of Service ('Terms') govern your access to and use of our website, services, and applications (collectively, the 'Service')."}
                    </Text>

                    <Heading as="h2" size="lg">
                        1. {getTranslation("terms_acceptance_title") || "Acceptance of Terms"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_acceptance_content") ||
                            "By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the Service."}
                    </Text>

                    <Heading as="h2" size="lg">
                        2. {getTranslation("terms_accounts_title") || "Accounts"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_accounts_content") ||
                            "When you create an account with us, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account and password."}
                    </Text>

                    <Heading as="h2" size="lg">
                        3. {getTranslation("terms_rules_title") || "Service Rules"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_rules_intro") || "You agree not to engage in any of the following prohibited activities:"}
                    </Text>
                    <List spacing={2} pl={5}>
                        <ListItem>• {getTranslation("terms_rule_1") || "Copying, distributing, or disclosing any part of the Service in any medium"}</ListItem>
                        <ListItem>• {getTranslation("terms_rule_2") || "Using any automated system to access the Service"}</ListItem>
                        <ListItem>• {getTranslation("terms_rule_3") || "Interfering with or disrupting the integrity or performance of the Service"}</ListItem>
                        <ListItem>• {getTranslation("terms_rule_4") || "Attempting to bypass any measures we may use to prevent unauthorized access"}</ListItem>
                    </List>

                    <Heading as="h2" size="lg">
                        4. {getTranslation("terms_api_title") || "API Usage"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_api_content") ||
                            "Our API is provided for developers to build applications that interact with CzechFabric. You may not use our API in a manner that exceeds reasonable request volume or constitutes excessive or abusive usage."}
                    </Text>

                    <Heading as="h2" size="lg">
                        5. {getTranslation("terms_modifications_title") || "Modifications"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_modifications_content") ||
                            "We reserve the right to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page."}
                    </Text>

                    <Heading as="h2" size="lg">
                        6. {getTranslation("terms_contact_title") || "Contact Us"}
                    </Heading>
                    <Text>
                        {getTranslation("terms_contact_content") ||
                            "If you have any questions about these Terms, please contact us at legal@czechfabric.cz."}
                    </Text>
                </VStack>
            </LegalLayout>

        </Box>
    );
};

export default Terms;