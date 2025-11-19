import { useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import useCustomToast from "../../hooks/useCustomToast";
import { processOAuthTokens } from "../../utils";
import { useTranslationHelper } from "../../utils/translationHelper";

const OAuthSuccess = () => {
  const navigate = useNavigate();
  const showToast = useCustomToast();
  const hasProcessedRef = useRef(false);
  const { getTranslation, isTranslationsLoading, error } = useTranslationHelper();

  useEffect(() => {
    if (isTranslationsLoading || error) return;
    if (hasProcessedRef.current) return;
    hasProcessedRef.current = true;

    const tokens = processOAuthTokens();

    if (tokens) {
      navigate({ to: "/" });
      showToast(
        getTranslation("oauth_success_welcome") || "Welcome!",
        getTranslation("oauth_success_message") || "You have successfully logged in.",
        "success"
      );
    } else {
      showToast(
        getTranslation("oauth_error_title") || "Login Failed",
        getTranslation("oauth_error_message") || "Missing or invalid tokens.",
        "error"
      );
      setTimeout(() => {
        navigate({ to: "/auth/login?error=missing_tokens" });
      }, 1000);
    }
  }, [isTranslationsLoading, error, navigate, showToast, getTranslation]);

  return <p>{getTranslation("oauth_processing") || "Processing login..."}</p>;
};

export default OAuthSuccess;
