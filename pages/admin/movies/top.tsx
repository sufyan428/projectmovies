import { useEffect, useState } from 'react';
import { supabase, TopMovie } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import AdminLayout from '@/components/admin/AdminLayout';
import { Trash2 } from 'lucide-react';

export default function TopMoviesPage() {
    const [items, setItems] = useState<TopMovie[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('top_movies')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching top movies:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            const { error } = await supabase.from('top_movies').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const togglePublish = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('top_movies')
                .update({ is_published: !current })
                .eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-white">Top Movies of the Week</h1>
                </div>

                <DataTable<TopMovie>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Movie',
                            cell: (item) => (
                                <div className="flex items-center gap-3">
                                    <img
                                        src={item.image_url}
                                        alt={item.title}
                                        className="w-12 h-16 object-cover rounded-md"
                                    />
                                    <div>
                                        <div className="font-bold text-white">{item.title}</div>
                                        <div className="text-xs text-gray-500">by {item.user_name}</div>
                                    </div>
                                </div>
                            )
                        },
                        {
                            header: 'Why Top?',
                            accessorKey: 'why_top',
                            className: 'max-w-xs truncate'
                        },
                        {
                            header: 'Week',
                            accessorKey: 'week_number'
                        },
                        {
                            header: 'Status',
                            cell: (item) => (
                                <button
                                    onClick={() => togglePublish(item.id, item.is_published)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${item.is_published
                                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                            : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                        }`}
                                >
                                    {item.is_published ? 'Published' : 'Pending'}
                                </button>
                            )
                        },
                        {
                            header: 'Actions',
                            cell: (item) => (
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )
                        }
                    ]}
                />
            </div>
        </AdminLayout>
    );
}
