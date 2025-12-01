import RoleLayout from "../../layouts/RoleLayout"
import { teacherMenu } from "./menu"

export default function Documents() {
  return (
    <RoleLayout menu={ teacherMenu } >
      <h4>Documents</h4>
    </RoleLayout>
  )
}
