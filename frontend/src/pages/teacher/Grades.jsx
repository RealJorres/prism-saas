import DashboardLayout from "../../layouts/DashboardLayout"
import RoleLayout from "../../layouts/RoleLayout"
import { teacherMenu } from './menu'

export default function Grades() {
  return (
    <RoleLayout menu={teacherMenu}>
      <h4>Grades</h4>
    </RoleLayout>
  )
}
