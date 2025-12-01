import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { teacherMenu } from "./menu"

export default function Attendance() {
  return (
    <RoleLayout menu={ teacherMenu }>
      <h4>Attendance</h4>
    </RoleLayout>
  )
}
