import {Button, Flex, Text, Spinner} from "@chakra-ui/react";
import {useTranslationHelper} from "../../utils/translationHelper";

type PaginationFooterProps = {
    hasNextPage?: boolean;
    hasPreviousPage?: boolean;
    onChangePage: (newPage: number) => void;
    page: number;
};

export function PaginationFooter({
                                     hasNextPage,
                                     hasPreviousPage,
                                     onChangePage,
                                     page,
                                 }: PaginationFooterProps) {
    const {getTranslation, isTranslationsLoading, error} = useTranslationHelper();

    const previousLabel = getTranslation("pagination_previous") || "Previous";
    const nextLabel = getTranslation("pagination_next") || "Next";
    const pageLabel =
        getTranslation("pagination_page")?.replace("{page}", page.toString()) || `Page ${page}`;

    return (
        <Flex gap={4} alignItems="center" mt={6} direction="row" justifyContent="center">
            <Button
                onClick={() => onChangePage(page - 1)}
                isDisabled={!hasPreviousPage || page <= 1}
                colorScheme="teal"
                variant="outline"
                aria-label={previousLabel}
            >
                {isTranslationsLoading ? <Spinner size="sm"/> : previousLabel}
            </Button>

            <Text fontWeight="bold" minW="80px" textAlign="center">
                {isTranslationsLoading ? <Spinner size="sm"/> : pageLabel}
            </Text>

            <Button
                onClick={() => onChangePage(page + 1)}
                isDisabled={!hasNextPage}
                colorScheme="teal"
                variant="outline"
                aria-label={nextLabel}
            >
                {isTranslationsLoading ? <Spinner size="sm"/> : nextLabel}
            </Button>
        </Flex>
    );
}
