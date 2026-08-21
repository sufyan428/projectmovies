import { useEffect, useState } from 'react';
import { supabase, Carousel } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import ImageUpload from '@/components/admin/ImageUpload';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, Save, X } from 'lucide-react';

export default function CarouselPage() {
    const [items, setItems] = useState<Carousel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    // New Item State
    const [newItem, setNewItem] = useState({
        title: '',
        description: '',
        image_url: '',
        movie_name: '',
        order_index: 0,
        is_active: true
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('carousel')
                .select('*')
                .order('order_index', { ascending: true });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching carousel:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddItem = async () => {
        if (!newItem.title || !newItem.image_url) {
            alert('Title and Image are required');
            return;
        }

        try {
            const { error } = await supabase
                .from('carousel')
                .insert([newItem]);

            if (error) throw error;

            setIsAdding(false);
            setNewItem({
                title: '',
                description: '',
                image_url: '',
                movie_name: '',
                order_index: items.length + 1,
                is_active: true
            });
            fetchItems();
        } catch (error) {
            console.error('Error adding item:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this item?')) return;

        try {
            const { error } = await supabase
                .from('carousel')
                .delete()
                .eq('id', id);

            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    const toggleActive = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('carousel')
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
                    <h1 className="text-3xl font-bold text-white">Carousel</h1>
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isAdding ? <X size={20} /> : <Plus size={20} />}
                        {isAdding ? 'Cancel' : 'Add Item'}
                    </button>
                </div>

                {isAdding && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                        <h2 className="text-xl font-semibold text-white mb-4">Add New Item</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={newItem.title}
                                        onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        placeholder="Movie Title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                    <textarea
                                        value={newItem.description || ''}
                                        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        rows={3}
                                        placeholder="Short description..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Movie Name (Search)</label>
                                        <input
                                            type="text"
                                            value={newItem.movie_name || ''}
                                            onChange={(e) => setNewItem({ ...newItem, movie_name: e.target.value })}
                                            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Order</label>
                                        <input
                                            type="number"
                                            value={newItem.order_index}
                                            onChange={(e) => setNewItem({ ...newItem, order_index: parseInt(e.target.value) })}
                                            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Backdrop Image *</label>
                                <ImageUpload
                                    value={newItem.image_url}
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
                                Save Item
                            </button>
                        </div>
                    </div>
                )}

                <DataTable<Carousel>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Order',
                            accessorKey: 'order_index',
                            className: 'w-20'
                        },
                        {
                            header: 'Image',
                            cell: (item) => (
                                <img
                                    src={item.image_url}
                                    alt={item.title}
                                    className="w-24 h-14 object-cover rounded-md"
                                />
                            )
                        },
                        {
                            header: 'Details',
                            cell: (item) => (
                                <div>
                                    <div className="font-medium text-white">{item.title}</div>
                                    <div className="text-sm text-gray-500 line-clamp-1">{item.description}</div>
                                </div>
                            )
                        },
                        {
                            header: 'Status',
                            cell: (item) => (
                                <button
                                    onClick={() => toggleActive(item.id, item.is_active)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${item.is_active
                                            ? 'bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20'
                                            : 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
                                        }`}
                                >
                                    {item.is_active ? 'Active' : 'Inactive'}
                                </button>
                            )
                        },
                        {
                            header: 'Actions',
                            cell: (item) => (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            )
                        }
                    ]}
                />
            </div>
        </AdminLayout>
    );
}
