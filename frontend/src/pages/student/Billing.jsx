import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { studentMenu } from "./menu"

export default function Billing() {
  return (
    <RoleLayout menu={studentMenu}>
      <h4>Billing</h4>
    </RoleLayout>
  )
}
