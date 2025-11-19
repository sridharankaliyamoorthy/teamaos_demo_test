import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useNavigate} from "@tanstack/react-router";
import {useState} from "react";
import {AxiosError} from "axios";

import {
    CoreAuthService,
    CoreUserProfileService,
    CoreOauthService,
} from "../client";

import type {
    Token,
    UserCreate,
    UserPublic,
    TokenRefreshRequest,
} from "../client";

import useCustomToast from "./useCustomToast";
import useTranslations from "./useTranslations";

const isLoggedIn = () => {
    const token = localStorage.getItem("access_token");
    if (!token) return false;
    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return typeof payload.exp === "number" && payload.exp * 1000 > Date.now();
    } catch {
        return false;
    }
};

const useAuth = () => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const showToast = useCustomToast();
    const queryClient = useQueryClient();

    const currentUser = queryClient.getQueryData<UserPublic>(["currentUser"]);
    const langFromUser = currentUser?.preferred_language;
    const storedLang = localStorage.getItem("preferred_language");
    const language = langFromUser || storedLang || "en";

    const {data: translationsData} = useTranslations(language);
    const translations = translationsData ?? {};
    const getTranslation = (key: string): string => translations[key] || key;


    type OAuthUrls = {
        google?: string | null;
        facebook?: string | null;
        github?: string | null;
    };
    Boolean(apiUrl);
    // @ts-ignore
    const {data: oauthUrlsData} = useQuery<OAuthUrls, unknown>({
        queryKey: ["oauthUrls"],
        queryFn: async (): Promise<OAuthUrls> => {
            // @ts-ignore
            return CoreOauthService.getOauthUrlsApiOauthUrlsGet();
        },
        enabled: Boolean(apiUrl),
        staleTime: 1000 * 60 * 5,
        placeholderData: {google: null, facebook: null, github: null},
        // @ts-ignore
        onError: (error: any) => {
            console.error("OAuth fetch failed:", error);
            showToast(
                getTranslation("oauth_error"),
                getTranslation("oauth_error_message"),
                "error"
            );
        },
    });

    const oauthUrls = oauthUrlsData ?? {google: null, facebook: null, github: null};

    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem("refresh_token");
            if (refreshToken) {
                await CoreAuthService.logoutUser({
                    requestBody: {refresh_token: refreshToken} as TokenRefreshRequest,
                });
            }
        } catch (err: any) {
            if (err.response?.status === 401) {
                console.warn("Token already invalid.");
            } else {
                console.error("Logout error:", err);
            }
        }
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        queryClient.setQueryData(["currentUser"], null);
        navigate({to: "/"});
        showToast(getTranslation("logged_out"), getTranslation("logged_out_successfully"), "info");
    };

    const {data: user, isLoading} = useQuery<UserPublic | null, AxiosError>({
        queryKey: ["currentUser"],
        queryFn: async () => {
            try {
                return await CoreUserProfileService.getCurrentUser();
            } catch (err) {
                if (err instanceof AxiosError && err.response?.status === 401) {
                    await logout();
                }
                throw err;
            }
        },
        enabled: isLoggedIn(),
        staleTime: 1000 * 60 * 5,
        retry: false,
        refetchOnWindowFocus: false,
        select: (data) => data ?? null,
    });

    const signUpMutation = useMutation({
        mutationFn: async (data: UserCreate) =>
            CoreAuthService.registerNewUser({requestBody: data}),
        onSuccess: () => {
            navigate({to: "/auth/login"});
            showToast(
                getTranslation("account_created"),
                getTranslation("account_created_message"),
                "success"
            );
        },
        onError: (err: unknown) => {
            let errDetail = "An error occurred";
            if (err instanceof AxiosError) {
                errDetail = err.response?.data?.message?.details ?? err.message;
            } else {
                errDetail = getTranslation("user_already_exists");
            }
            showToast(getTranslation("signup_failed"), errDetail, "error");
        },
        onSettled: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
        },
    });

    const loginMutation = useMutation({
        mutationFn: async ({username, password}: { username: string; password: string }) => {
            const response: Token = await CoreAuthService.loginUser({
                formData: {
                    username,
                    password,
                    grant_type: "password",
                },
            });
            localStorage.setItem("access_token", response.access_token);
            localStorage.setItem("refresh_token", response.refresh_token ?? "");
            const userProfile = await CoreUserProfileService.getCurrentUser();
            queryClient.setQueryData(["currentUser"], userProfile);
        },
        onSuccess: () => {
            navigate({to: "/"});
            showToast(getTranslation("welcome"), getTranslation("login_success"), "success");
        },
        onError: (err: unknown) => {
            let errDetail = "Invalid credentials";
            if (err instanceof AxiosError) {
                errDetail = err.response?.data?.message ?? err.message;
            }
            setError(errDetail);
            showToast(getTranslation("login_failed"), errDetail, "error");
        },
    });

    return {
        signUpMutation,
        loginMutation,
        logout,
        user,
        isLoading,
        oauthUrls,
        error,
        resetError: () => setError(null),
    };
};

export {isLoggedIn};
export default useAuth;
