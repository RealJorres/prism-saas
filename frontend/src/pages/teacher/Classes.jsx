import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { teacherMenu } from "./menu"

export default function Classes() {
  return (
    <RoleLayout menu={teacherMenu}>
      <h4>Classes</h4>
      <p>List of subjects, schedule, teacher assignments...</p>
    </RoleLayout>
  )
}
