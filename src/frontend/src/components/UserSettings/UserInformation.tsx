import {
    Box,
    Button,
    Container,
    Flex,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Heading,
    Input,
    Select,
    Text,
    useColorModeValue,
} from "@chakra-ui/react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useState, useEffect} from "react";
import {useForm, type SubmitHandler} from "react-hook-form";

import {CoreUserProfileService} from "../../client";
import useAuth from "../../hooks/useAuth";
import useCustomToast from "../../hooks/useCustomToast";
import {emailPattern, handleError} from "../../utils";
import {useTranslationHelper} from "../../utils/translationHelper";

interface UserUpdateExtended {
    full_name?: string;
    email?: string | null;
    preferred_language?: string;
}

const UserInformation = () => {
    const color = useColorModeValue("inherit", "ui.light");
    const showToast = useCustomToast();
    const queryClient = useQueryClient();
    const [editMode, setEditMode] = useState(false);

    const {user: currentUser} = useAuth();
    const {getTranslation, language, isTranslationsLoading} = useTranslationHelper();

    const {
        register,
        handleSubmit,
        reset,
        getValues,
        formState: {isSubmitting, errors, isDirty},
    } = useForm<UserUpdateExtended>({
        mode: "onBlur",
        criteriaMode: "all",
        defaultValues: {
            full_name: currentUser?.full_name || "",
            email: currentUser?.email || "",
            preferred_language: currentUser?.preferred_language || language,
        },
    });

    useEffect(() => {
        if (currentUser) {
            reset({
                full_name: currentUser.full_name || "",
                email: currentUser.email || "",
                preferred_language: currentUser.preferred_language || language,
            });
        }
    }, [currentUser, reset, language]);

    const mutation = useMutation({
        mutationFn: (data: UserUpdateExtended) =>
            CoreUserProfileService.updateCurrentUser({requestBody: data}),
        onSuccess: () => {
            const newLang = getValues("preferred_language");
            localStorage.setItem("preferred_language", newLang ?? "en");

            showToast(
                getTranslation("success"),
                getTranslation("user_information_update_success"),
                "success"
            );

            queryClient.invalidateQueries({queryKey: ["currentUser"]});
            setEditMode(false);
        },
        onError: (err) => handleError(err, showToast),
    });

    const onSubmit: SubmitHandler<UserUpdateExtended> = (data) => {
        mutation.mutate(data);
    };

    const onCancel = () => {
        reset();
        setEditMode(false);
    };

    if (isTranslationsLoading || !currentUser) return <p>Loading...</p>;

    return (
        <Container maxW="full" px={{base: 4, md: 8}} py={6}>
            <Heading size="sm" mb={4}>
                {getTranslation("user_information_heading")}
            </Heading>
            <Box
                as="form"
                w="100%"
                maxW="lg"
                onSubmit={handleSubmit(onSubmit)}
            >
                <FormControl>
                    <FormLabel color={color} htmlFor="full_name">
                        {getTranslation("form_label_full_name")}
                    </FormLabel>
                    {editMode ? (
                        <Input
                            id="full_name"
                            {...register("full_name", {maxLength: 50})}
                            type="text"
                            size="md"
                        />
                    ) : (
                        <Text py={2} color={!currentUser?.full_name ? "ui.dim" : "inherit"}>
                            {currentUser?.full_name || getTranslation("form_text_na")}
                        </Text>
                    )}
                </FormControl>

                <FormControl mt={4} isInvalid={!!errors.email}>
                    <FormLabel color={color} htmlFor="email">
                        {getTranslation("form_label_email")}
                    </FormLabel>
                    {editMode ? (
                        <Input
                            id="email"
                            type="email"
                            placeholder={getTranslation("form_placeholder_email")}
                            {...register("email", {
                                required: getTranslation("form_validation_email_required"),
                                pattern: emailPattern,
                            })}
                        />
                    ) : (
                        <Text py={2} isTruncated>
                            {currentUser?.email}
                        </Text>
                    )}
                    <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
                </FormControl>

                <FormControl mt={4}>
                    <FormLabel color={color} htmlFor="preferred_language">
                        {getTranslation("form_label_preferred_language")}
                    </FormLabel>
                    {editMode ? (
                        <Select id="preferred_language" {...register("preferred_language")}>
                            <option value="en">{getTranslation("language_english")}</option>
                            <option value="cs">{getTranslation("language_czech")}</option>
                        </Select>
                    ) : (
                        <Text py={2}>
                            {currentUser?.preferred_language || getTranslation("form_text_na")}
                        </Text>
                    )}
                </FormControl>

                <Flex mt={6} gap={4}>
                    <Button
                        type={editMode ? "submit" : "button"}
                        onClick={!editMode ? () => setEditMode(true) : undefined}
                        isLoading={editMode && isSubmitting}
                        isDisabled={editMode && (!isDirty || !getValues("email"))}
                        variant="primary"
                    >
                        {editMode ? getTranslation("button_save") : getTranslation("button_edit")}
                    </Button>
                    {editMode && (
                        <Button onClick={onCancel} isDisabled={isSubmitting}>
                            {getTranslation("button_cancel")}
                        </Button>
                    )}
                </Flex>
            </Box>
        </Container>
    );
};

export default UserInformation;
