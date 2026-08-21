import { useEffect, useState } from 'react';
import { supabase, Edit } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import AdminLayout from '@/components/admin/AdminLayout';
import { Trash2 } from 'lucide-react';

export default function EditsPage() {
    const [items, setItems] = useState<Edit[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('edits')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching edits:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            const { error } = await supabase.from('edits').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const togglePublish = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('edits')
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
                    <h1 className="text-3xl font-bold text-white">Edits (Videos)</h1>
                </div>

                <DataTable<Edit>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Video',
                            cell: (item) => (
                                <div className="w-32 h-20 bg-gray-900 rounded-lg overflow-hidden flex-shrink-0 relative group">
                                    {item.video_url.includes('youtube') ? (
                                        <img
                                            src={`https://img.youtube.com/vi/${item.video_url.split('embed/')[1] || item.video_url.split('v=')[1]}/0.jpg`}
                                            alt={item.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <video src={item.video_url} className="w-full h-full object-cover" />
                                    )}
                                    <a href={item.video_url} target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs">Play</a>
                                </div>
                            )
                        },
                        {
                            header: 'Details',
                            cell: (item) => (
                                <div>
                                    <div className="font-medium text-white">{item.title}</div>
                                    <div className="text-sm text-gray-500">{item.movie_name}</div>
                                    <div className="text-xs text-gray-600 mt-1">Editor: {item.editor_name}</div>
                                </div>
                            )
                        },
                        {
                            header: 'Description',
                            accessorKey: 'description',
                            className: 'max-w-xs truncate text-gray-500'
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
