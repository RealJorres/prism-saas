import RoleLayout from "../../layouts/RoleLayout"
import { studentMenu } from "./menu"

export default function StudentDashboard() {
  return (
    <RoleLayout menu={studentMenu}>
      <h1 className="text-3xl font-semibold mb-6">Student Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="card bg-blue-200/60 dark:bg-blue-900/40 p-6 shadow-xl">
          <h2 className="text-xl">GPA</h2>
          <p className="text-4xl font-bold mt-2">1.49</p>
        </div>

        <div className="card bg-yellow-200/60 dark:bg-yellow-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Current Classes</h2>
          <p className="text-4xl font-bold mt-2">8</p>
        </div>

        <div className="card bg-green-200/60 dark:bg-green-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Absences</h2>
          <p className="text-4xl font-bold mt-2">2</p>
        </div>

      </div>
    </RoleLayout>
  )
}
