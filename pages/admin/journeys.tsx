import { useEffect, useState } from 'react';
import { supabase, Journey } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import ImageUpload from '@/components/admin/ImageUpload';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';

export default function JourneysPage() {
    const [items, setItems] = useState<Journey[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [formData, setFormData] = useState<{
        category: 'actor' | 'actress' | 'director';
        title: string;
        description: string;
        person_name: string;
        image_url: string;
        timeline_data: string; // Using string for textarea editing
        order_index: number;
    }>({
        category: 'actor',
        title: '',
        description: '',
        person_name: '',
        image_url: '',
        timeline_data: '[]',
        order_index: 0
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('journeys')
                .select('*')
                .order('order_index', { ascending: true });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching journeys:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (item: Journey) => {
        setEditingId(item.id);
        setFormData({
            category: item.category,
            title: item.title,
            description: item.description || '',
            person_name: item.person_name,
            image_url: item.image_url,
            timeline_data: JSON.stringify(item.timeline_data, null, 2),
            order_index: item.order_index
        });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setEditingId(null);
        setFormData({
            category: 'actor',
            title: '',
            description: '',
            person_name: '',
            image_url: '',
            timeline_data: '[]',
            order_index: items.length + 1
        });
        setIsEditing(true);
    };

    const handleSave = async () => {
        if (!formData.title || !formData.person_name || !formData.image_url) {
            alert('Title, Person Name, and Image are required');
            return;
        }

        let parsedTimeline;
        try {
            parsedTimeline = JSON.parse(formData.timeline_data);
        } catch (e) {
            alert('Invalid JSON in Timeline Data');
            return;
        }

        try {
            if (editingId) {
                // Update
                const { error } = await supabase
                    .from('journeys')
                    .update({ ...formData, timeline_data: parsedTimeline })
                    .eq('id', editingId);
                if (error) throw error;
            } else {
                // Insert
                const { error } = await supabase
                    .from('journeys')
                    .insert([{ ...formData, timeline_data: parsedTimeline }]);
                if (error) throw error;
            }

            setIsEditing(false);
            fetchItems();
        } catch (error) {
            console.error('Error saving journey:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            const { error } = await supabase.from('journeys').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-white">Journeys</h1>
                    <button
                        onClick={isEditing ? () => setIsEditing(false) : handleAddNew}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isEditing ? <X size={20} /> : <Plus size={20} />}
                        {isEditing ? 'Cancel' : 'Add Journey'}
                    </button>
                </div>

                {isEditing && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                        <h2 className="text-xl font-semibold text-white mb-4">{editingId ? 'Edit Journey' : 'New Journey'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                                            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        >
                                            <option value="actor">Actor</option>
                                            <option value="actress">Actress</option>
                                            <option value="director">Director</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Order</label>
                                        <input
                                            type="number"
                                            value={formData.order_index}
                                            onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
                                            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        placeholder="e.g. Tom Hanks Journey"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Person Name *</label>
                                    <input
                                        type="text"
                                        value={formData.person_name}
                                        onChange={(e) => setFormData({ ...formData, person_name: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Timeline Data (JSON) *</label>
                                    <textarea
                                        value={formData.timeline_data}
                                        onChange={(e) => setFormData({ ...formData, timeline_data: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500"
                                        rows={6}
                                        placeholder='[{"year": 2024, "title": "Movie", "description": "..."}]'
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Image *</label>
                                <ImageUpload
                                    value={formData.image_url}
                                    onChange={(url) => setFormData({ ...formData, image_url: url })}
                                />
                                <div className="mt-4">
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                    <textarea
                                        value={formData.description || ''}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleSave}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Save size={20} />
                                Save Journey
                            </button>
                        </div>
                    </div>
                )}

                <DataTable<Journey>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Image',
                            cell: (item) => (
                                <img
                                    src={item.image_url}
                                    alt={item.person_name}
                                    className="w-16 h-16 object-cover rounded-full"
                                />
                            )
                        },
                        {
                            header: 'Person',
                            accessorKey: 'person_name',
                            className: 'font-bold text-white'
                        },
                        {
                            header: 'Title',
                            accessorKey: 'title',
                            className: 'text-gray-400'
                        },
                        {
                            header: 'Category',
                            cell: (item) => (
                                <span className="capitalize px-2 py-1 bg-gray-800 rounded-md text-xs">{item.category}</span>
                            )
                        },
                        {
                            header: 'Actions',
                            cell: (item) => (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="p-2 text-gray-500 hover:text-white transition-colors"
                                        title="Edit Journey"
                                    >
                                        <Edit size={18} />
                                    </button>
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
