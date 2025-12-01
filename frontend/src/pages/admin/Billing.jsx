import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { adminMenu } from "./menu"

export default function Billing() {
  return (
    <RoleLayout menu={ adminMenu }>
      <h4>Billing</h4>
    </RoleLayout>
  )
}
