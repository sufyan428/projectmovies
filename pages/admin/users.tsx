import { useEffect, useState } from 'react';
import { supabase, User } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import AdminLayout from '@/components/admin/AdminLayout';

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleAdmin = async (userId: string, currentStatus: boolean) => {
        if (!confirm(`Are you sure you want to ${currentStatus ? 'remove' : 'grant'} admin privileges?`)) return;

        try {
            const { error } = await supabase
                .from('users')
                .update({ is_admin: !currentStatus })
                .eq('id', userId);

            if (error) throw error;
            fetchUsers(); // Refresh list
        } catch (error) {
            console.error('Error updating user:', error);
            alert('Failed to update user status');
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-white">Users</h1>
                    <div className="text-gray-400">Total: {users.length}</div>
                </div>

                <DataTable<User>
                    isLoading={isLoading}
                    data={users}
                    columns={[
                        {
                            header: 'User',
                            cell: (user) => (
                                <div className="flex items-center gap-3">
                                    {user.avatar_url && (
                                        <img
                                            src={user.avatar_url}
                                            alt={user.email}
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    )}
                                    <div>
                                        <div className="font-medium text-white">{user.full_name || 'N/A'}</div>
                                        <div className="text-xs text-gray-500">{user.email}</div>
                                    </div>
                                </div>
                            )
                        },
                        {
                            header: 'Role',
                            cell: (user) => (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.is_admin
                                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                        : 'bg-gray-800 text-gray-400'
                                    }`}>
                                    {user.is_admin ? 'Admin' : 'User'}
                                </span>
                            )
                        },
                        {
                            header: 'Joined',
                            accessorKey: 'created_at',
                            cell: (user) => (
                                <span>
                                    {new Date(user.created_at).toLocaleDateString()}
                                </span>
                            )
                        },
                        {
                            header: 'Actions',
                            cell: (user) => (
                                <button
                                    onClick={() => toggleAdmin(user.id, user.is_admin)}
                                    className="text-xs hover:text-white text-gray-500 transition-colors"
                                >
                                    {user.is_admin ? 'Remove Admin' : 'Make Admin'}
                                </button>
                            )
                        }
                    ]}
                />
            </div>
        </AdminLayout>
    );
}
