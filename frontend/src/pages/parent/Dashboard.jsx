import RoleLayout from "../../layouts/RoleLayout"
import { parentMenu } from "./menu"

export default function ParentDashboard() {
  return (
    <RoleLayout menu={parentMenu}>
      <h1 className="text-3xl font-semibold mb-6">Parent Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="card bg-orange-200/60 dark:bg-orange-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Children</h2>
          <p className="text-4xl font-bold mt-2">2</p>
        </div>

        <div className="card bg-blue-200/60 dark:bg-blue-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Grades Posted</h2>
          <p className="text-4xl font-bold mt-2">14</p>
        </div>

        <div className="card bg-red-200/60 dark:bg-red-900/40 p-6 shadow-xl">
          <h2 className="text-xl">Absences</h2>
          <p className="text-4xl font-bold mt-2">3</p>
        </div>

      </div>
    </RoleLayout>
  )
}
