import RoleLayout from "../../layouts/RoleLayout"
import { superAdminMenu } from "./menu"

export default function SuperAdminDashboard() {
  return (
    <RoleLayout menu={superAdminMenu}>
      <h1 className="text-3xl font-semibold mb-6">Super Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="card bg-white/70 dark:bg-gray-800/60 p-6 shadow-xl">
          <h2 className="text-xl">Total Schools</h2>
          <p className="text-4xl font-bold mt-2">42</p>
        </div>

        <div className="card bg-white/70 dark:bg-gray-800/60 p-6 shadow-xl">
          <h2 className="text-xl">Total Users</h2>
          <p className="text-4xl font-bold mt-2">12,940</p>
        </div>

        <div className="card bg-white/70 dark:bg-gray-800/60 p-6 shadow-xl">
          <h2 className="text-xl">Active Subscriptions</h2>
          <p className="text-4xl font-bold mt-2">39</p>
        </div>

      </div>
    </RoleLayout>
  )
}
