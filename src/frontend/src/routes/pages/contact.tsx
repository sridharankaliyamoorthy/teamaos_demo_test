import {createFileRoute} from "@tanstack/react-router";
import ContactPage from "../../components/Home/ContactUs";




export const Route = createFileRoute("/pages/contact")({
    component: ContactPage,
});
