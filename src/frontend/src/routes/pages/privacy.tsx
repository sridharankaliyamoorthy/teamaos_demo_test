import {createFileRoute} from "@tanstack/react-router";
import PrivacyPage from "../../components/Home/PrivacyPage";





export const Route = createFileRoute("/pages/privacy")({
    component: PrivacyPage,
});
