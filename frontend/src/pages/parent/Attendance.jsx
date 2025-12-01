import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { parentMenu } from './menu'

export default function Attendance() {
  return (
    <RoleLayout menu={ parentMenu }>
      <h4>Attendance</h4>
    </RoleLayout>
  )
}
