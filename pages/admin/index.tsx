import AdminLayout from '@/components/admin/AdminLayout';

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400">Welcome to the Cinephile Admin Panel.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-medium text-gray-400 mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-white">--</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-medium text-gray-400 mb-2">Pending Reviews</h3>
            <p className="text-3xl font-bold text-white">--</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-medium text-gray-400 mb-2">Active Debates</h3>
            <p className="text-3xl font-bold text-white">--</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-medium text-gray-400 mb-2">Newsletter Subs</h3>
            <p className="text-3xl font-bold text-white">--</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}