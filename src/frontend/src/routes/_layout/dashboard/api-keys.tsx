import { createFileRoute } from '@tanstack/react-router'
import ApiKeysManagement from "../../../components/UserSettings/ApiKeysManagement";

export const Route = createFileRoute('/_layout/dashboard/api-keys')({
  component: ApiKeysManagement,
})
