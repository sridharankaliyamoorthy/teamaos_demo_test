import useTranslations from "../../hooks/useTranslations";
import useAuth from "../../hooks/useAuth";

const TranslationComponent = ({ textKey }: { textKey: string }) => {
  const { user, isLoading: authLoading } = useAuth();
  const language = user?.preferred_language || "en";

  const {
    data: translations,
    isLoading: translationsLoading,
    error,
  } = useTranslations(language);

  //  If user is still loading, fallback to textKey
  if (authLoading) return <p>{textKey}</p>;

  //  If translations are loading, use fallback
  if (translationsLoading) return <p>{textKey}</p>;

  //  If there was an error loading translations, fallback too
  if (error) {
    console.error("Translation load error:", error);
    return <p>{textKey}</p>;
  }

  //  Safely get translation or fallback to key
  const translatedText = translations?.[textKey] || textKey;

  return <p>{translatedText}</p>;
};

export default TranslationComponent;
