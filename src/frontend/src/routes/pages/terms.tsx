import {createFileRoute} from "@tanstack/react-router";
import TermsOfUsePage from "../../components/Home/TermsOfUsePage";


export const Route = createFileRoute("/pages/terms")({
    component: TermsOfUsePage,
});
