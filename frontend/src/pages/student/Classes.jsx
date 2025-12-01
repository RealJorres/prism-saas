import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { studentMenu } from "./menu"

export default function Classes() {
  return (
    <RoleLayout menu={studentMenu}>
      <h4>Classes</h4>
      <p>List of subjects, schedule, teacher assignments...</p>
    </RoleLayout>
  )
}
