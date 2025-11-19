export const emailPattern = {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: "form_invalid_email_address", // translation key
};

export const namePattern = {
    value: /^[A-Za-z\s\u00C0-\u017F]{1,30}$/,
    message: "form_invalid_name", // translation key
};

export const passwordRules = (isRequired = true) => {
    const rules: Record<string, any> = {
        minLength: {
            value: 8,
            message: "form_password_min_length",
        },
    };

    if (isRequired) {
        rules.required = "form_password_required";
    }

    return rules;
};

export const confirmPasswordRules = (
    getValues: () => Record<string, unknown>,
    isRequired = true,
) => {
    const rules: Record<string, any> = {
        validate: (value: string) => {
            const password = getValues().password || getValues().new_password;
            return value === password || "form_passwords_do_not_match";
        },
    };

    if (isRequired) {
        rules.required = "form_password_confirmation_required";
    }

    return rules;
};

export const handleError = (
    err: unknown,
    showToast: (title: string, message: string, status: "error" | "success" | "info") => void
) => {
    let errorMessage = "form_generic_error";

    if (typeof err === "object" && err !== null) {
        const detail = (err as any).body?.detail;

        if (typeof detail === "string") {
            errorMessage = detail;
        } else if (Array.isArray(detail) && detail.length > 0 && detail[0]?.msg) {
            errorMessage = detail[0].msg;
        }
    }

    showToast("error", errorMessage, "error");
};

export const processOAuthTokens = (): { accessToken: string; refreshToken: string } | null => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token");

    if (accessToken && refreshToken) {
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("refresh_token", refreshToken);
        return { accessToken, refreshToken };
    } else {
        console.error("oauth_tokens_missing_error"); // translation key if needed
        return null;
    }
};
