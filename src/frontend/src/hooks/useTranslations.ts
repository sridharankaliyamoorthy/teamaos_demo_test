import {useQuery} from "@tanstack/react-query";
import {CoreUtilsLanguageService} from "../client";
import {normalizeLanguageCode} from "../utils/languageUtils.ts";

type TranslationItem = {
    key: string;
    value: string;
};

// Optional: fallback language if desired (e.g., English)
const FALLBACK_LANGUAGE = "en";

const parseTranslations = (response: unknown): Record<string, string> => {
    const items: TranslationItem[] = Array.isArray(response)
        ? response
        : (response as any)?.items ?? [];

    return items.reduce((acc: Record<string, string>, {key, value}) => {
        acc[key] = value;
        return acc;
    }, {});
};

const useTranslations = (language: string) => {
    const normalizedLanguage = normalizeLanguageCode(language);

    return useQuery<Record<string, string>, Error>({
        queryKey: ['translations', normalizedLanguage],
        queryFn: async () => {
            try {
                const response = await CoreUtilsLanguageService.getLanguagesByCode({
                    languageCode: normalizedLanguage
                });

                const translations = parseTranslations(response);

                // 🧩 Optional fallback: if no translations found for current language
                if (!Object.keys(translations).length && language !== FALLBACK_LANGUAGE) {
                    const fallbackResponse =
                        await CoreUtilsLanguageService.getLanguagesByCode({
                            languageCode: FALLBACK_LANGUAGE,
                        });
                    console.warn(`[useTranslations] Falling back to ${FALLBACK_LANGUAGE}`);
                    return parseTranslations(fallbackResponse);
                }

                return translations;
            } catch (err) {
                console.error("[useTranslations] Failed to fetch translations:", err);

                // Still return empty object so the app can render
                return {};
            }
        },
        staleTime: Infinity,
        refetchOnWindowFocus: false,
        retry: 1, // only retry once to avoid user frustration
    });
};

export default useTranslations;
