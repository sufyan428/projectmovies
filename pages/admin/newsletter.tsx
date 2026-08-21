import { useEffect, useState } from 'react';
import { supabase, Newsletter } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import ImageUpload from '@/components/admin/ImageUpload';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, Save, X } from 'lucide-react';

export default function NewsletterPage() {
    const [items, setItems] = useState<Newsletter[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    const [newItem, setNewItem] = useState({
        title: '',
        description: '',
        image_url: '',
        is_active: true
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('newsletter')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching newsletter:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddItem = async () => {
        if (!newItem.title) {
            alert('Title is required');
            return;
        }

        try {
            const { error } = await supabase
                .from('newsletter')
                .insert([newItem]);

            if (error) throw error;

            setIsAdding(false);
            setNewItem({
                title: '',
                description: '',
                image_url: '',
                is_active: true
            });
            fetchItems();
        } catch (error) {
            console.error('Error adding newsletter:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            const { error } = await supabase.from('newsletter').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const toggleActive = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('newsletter')
                .update({ is_active: !current })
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
                    <h1 className="text-3xl font-bold text-white">Newsletter Cards</h1>
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isAdding ? <X size={20} /> : <Plus size={20} />}
                        {isAdding ? 'Cancel' : 'Add Card'}
                    </button>
                </div>

                {isAdding && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={newItem.title}
                                        onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                    <textarea
                                        value={newItem.description || ''}
                                        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        rows={3}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Image (Optional)</label>
                                <ImageUpload
                                    value={newItem.image_url || ''}
                                    onChange={(url) => setNewItem({ ...newItem, image_url: url })}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleAddItem}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Save size={20} />
                                Save Card
                            </button>
                        </div>
                    </div>
                )}

                <DataTable<Newsletter>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Image',
                            cell: (item) => item.image_url ? (
                                <img
                                    src={item.image_url}
                                    alt={item.title}
                                    className="w-24 h-16 object-cover rounded-md"
                                />
                            ) : <div className="w-24 h-16 bg-gray-800 rounded-md flex items-center justify-center text-xs text-gray-600">No Image</div>
                        },
                        {
                            header: 'Title',
                            accessorKey: 'title',
                            className: 'font-medium text-white'
                        },
                        {
                            header: 'Description',
                            accessorKey: 'description',
                            className: 'text-gray-500 line-clamp-1 max-w-xs'
                        },
                        {
                            header: 'Status',
                            cell: (item) => (
                                <button
                                    onClick={() => toggleActive(item.id, item.is_active)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${item.is_active
                                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                        }`}
                                >
                                    {item.is_active ? 'Active' : 'Inactive'}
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
