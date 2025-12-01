import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { studentMenu } from "./menu"

export default function Grades() {
  return (
    <RoleLayout menu={studentMenu}>
      <h4>Grades</h4>
    </RoleLayout>
  )
}
