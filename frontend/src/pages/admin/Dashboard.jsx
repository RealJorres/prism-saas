import RoleLayout from "../../layouts/RoleLayout"
import { adminMenu } from "./menu"

export default function AdminDashboard() {
  return (
    <RoleLayout menu={adminMenu}>
      <h1 className="text-3xl font-semibold mb-6">School Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="card bg-green-200/60 dark:bg-green-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Students</h2>
          <p className="text-4xl font-bold mt-2">1,430</p>
        </div>

        <div className="card bg-blue-200/60 dark:bg-blue-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Teachers</h2>
          <p className="text-4xl font-bold mt-2">82</p>
        </div>

        <div className="card bg-yellow-200/60 dark:bg-yellow-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Pending Enrollments</h2>
          <p className="text-4xl font-bold mt-2">118</p>
        </div>

      </div>
    </RoleLayout>
  )
}
