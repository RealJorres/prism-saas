import RoleLayout from "../../layouts/RoleLayout"
import { teacherMenu } from "./menu"

export default function TeacherDashboard() {
  return (
    <RoleLayout menu={teacherMenu}>
      <h1 className="text-3xl font-semibold mb-6">Teacher Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="card bg-purple-200/60 dark:bg-purple-900/40 p-6 shadow-xl">
          <h2 className="text-xl">My Classes</h2>
          <p className="text-4xl font-bold mt-2">5</p>
        </div>

        <div className="card bg-indigo-200/60 dark:bg-indigo-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Students</h2>
          <p className="text-4xl font-bold mt-2">142</p>
        </div>

        <div className="card bg-pink-200/60 dark:bg-pink-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Pending Grades</h2>
          <p className="text-4xl font-bold mt-2">27</p>
        </div>

      </div>
    </RoleLayout>
  )
}
