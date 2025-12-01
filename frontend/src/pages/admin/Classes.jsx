import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { adminMenu } from "./menu"

export default function Classes() {
  return (
    <RoleLayout menu={adminMenu}>
      <h4>Classes</h4>
      <p>List of subjects, schedule, teacher assignments...</p>
    </RoleLayout>
  )
}
