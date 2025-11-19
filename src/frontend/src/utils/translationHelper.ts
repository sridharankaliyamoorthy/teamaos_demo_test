import useTranslations from "../hooks/useTranslations";
import useAuth from "../hooks/useAuth";
import {normalizeLanguageCode} from "./languageUtils.ts";

/**
 * Detects browser language, e.g. "en-US" → "en"
 */
const detectBrowserLanguage = (): string => {
    const lang = navigator.language || navigator.languages?.[0] || "en";
    return lang.split("-")[0];
};

/**
 * A robust translation helper hook that:
 * - Uses user language if logged in
 * - Falls back to stored or browser language
 * - Provides a safe translation getter + optional replacements
 */
export const useTranslationHelper = () => {
    const {user} = useAuth();

    const getEffectiveLanguage = () => {
        const storedLang = localStorage.getItem('preferred_lang');
        const rawLang = storedLang || user?.preferred_language || detectBrowserLanguage();
        return normalizeLanguageCode(rawLang) || 'en';
    };

    const language = getEffectiveLanguage();

    const {
        data: translations,
        isLoading: isTranslationsLoading,
        error,
    } = useTranslations(language);

    /**
     * Replaces {placeholders} in translation string
     */
    const getTranslation = (
        key: string,
        replacements?: Record<string, string>
    ): string => {
        let base = translations?.[key] || key;

        if (replacements) {
            for (const [placeholder, value] of Object.entries(replacements)) {
                base = base.replace(new RegExp(`{${placeholder}}`, "g"), value);
            }
        }

        return base;
    };

    /**
     * Allows switching language and persisting preference
     */
    const setLanguage = (lang: string) => {
        localStorage.setItem("preferred_lang", lang);
        window.location.reload(); // Force reload for global changes (or use a refetch approach)
    };

    return {
        getTranslation,
        language,
        setLanguage,
        isTranslationsLoading,
        error,
        translations,
    };
};
