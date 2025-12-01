import DashboardLayout from "../layouts/DashboardLayout"

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="card bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl shadow-xl p-6">
          <h2 className="text-xl">Students</h2>
          <p className="text-4xl font-bold mt-2">1,430</p>
        </div>

        <div className="card bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl shadow-xl p-6">
          <h2 className="text-xl">Teachers</h2>
          <p className="text-4xl font-bold mt-2">82</p>
        </div>

        <div className="card bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl shadow-xl p-6">
          <h2 className="text-xl">Pending Enrollments</h2>
          <p className="text-4xl font-bold mt-2">118</p>
        </div>

      </div>
    </DashboardLayout>
  )
}
