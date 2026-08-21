import { useEffect, useState } from 'react';
import { supabase, Debate } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import ImageUpload from '@/components/admin/ImageUpload';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, Edit, MessageCircle, Save, X } from 'lucide-react';
import Link from 'next/link';

export default function DebatesPage() {
    const [items, setItems] = useState<Debate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    // Form State
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        debate_topic: '',
        movie1_title: '',
        movie1_image: '',
        movie2_title: '',
        movie2_image: '',
        is_active: true
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('debates')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching debates:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (item: Debate) => {
        setEditingId(item.id);
        setFormData({
            debate_topic: item.debate_topic || '',
            movie1_title: item.movie1_title,
            movie1_image: item.movie1_image,
            movie2_title: item.movie2_title,
            movie2_image: item.movie2_image,
            is_active: item.is_active
        });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setEditingId(null);
        setFormData({
            debate_topic: '',
            movie1_title: '',
            movie1_image: '',
            movie2_title: '',
            movie2_image: '',
            is_active: true
        });
        setIsEditing(true);
    };

    const handleSave = async () => {
        if (!formData.movie1_title || !formData.movie2_title || !formData.movie1_image || !formData.movie2_image) {
            alert('Key movie details are required');
            return;
        }

        try {
            if (editingId) {
                // Update
                const { error } = await supabase
                    .from('debates')
                    .update(formData)
                    .eq('id', editingId);
                if (error) throw error;
            } else {
                // Insert
                const { error } = await supabase
                    .from('debates')
                    .insert([formData]);
                if (error) throw error;
            }

            setIsEditing(false);
            fetchItems();
        } catch (error) {
            console.error('Error saving debate:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure? This will also delete all comments.')) return;
        try {
            const { error } = await supabase.from('debates').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const toggleActive = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('debates')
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
                    <h1 className="text-3xl font-bold text-white">Debates</h1>
                    <button
                        onClick={isEditing ? () => setIsEditing(false) : handleAddNew}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isEditing ? <X size={20} /> : <Plus size={20} />}
                        {isEditing ? 'Cancel' : 'Add Debate'}
                    </button>
                </div>

                {isEditing && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                        <h2 className="text-xl font-semibold text-white mb-4">{editingId ? 'Edit Debate' : 'New Debate'}</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Topic / Question</label>
                                <input
                                    type="text"
                                    value={formData.debate_topic}
                                    onChange={(e) => setFormData({ ...formData, debate_topic: e.target.value })}
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    placeholder="e.g. Which movie had better cinematography?"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Movie 1 */}
                                <div className="p-4 bg-black/50 rounded-lg border border-gray-800">
                                    <h3 className="text-purple-400 font-medium mb-3">Movie 1</h3>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Title</label>
                                            <input
                                                type="text"
                                                value={formData.movie1_title}
                                                onChange={(e) => setFormData({ ...formData, movie1_title: e.target.value })}
                                                className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-1.5 text-white text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Image</label>
                                            <ImageUpload
                                                value={formData.movie1_image}
                                                onChange={(url) => setFormData({ ...formData, movie1_image: url })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Movie 2 */}
                                <div className="p-4 bg-black/50 rounded-lg border border-gray-800">
                                    <h3 className="text-purple-400 font-medium mb-3">Movie 2</h3>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Title</label>
                                            <input
                                                type="text"
                                                value={formData.movie2_title}
                                                onChange={(e) => setFormData({ ...formData, movie2_title: e.target.value })}
                                                className="w-full bg-gray-900 border border-gray-800 rounded px-3 py-1.5 text-white text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Image</label>
                                            <ImageUpload
                                                value={formData.movie2_image}
                                                onChange={(url) => setFormData({ ...formData, movie2_image: url })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleSave}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Save size={20} />
                                Save Debate
                            </button>
                        </div>
                    </div>
                )}

                <DataTable<Debate>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Topic',
                            accessorKey: 'debate_topic',
                            className: 'font-medium text-white max-w-xs truncate'
                        },
                        {
                            header: 'Matchup',
                            cell: (item) => (
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-center">
                                        <img src={item.movie1_image} alt="" className="w-8 h-12 object-cover rounded" />
                                        <span className="text-[10px] text-gray-500 mt-1 max-w-[60px] truncate">{item.movie1_title}</span>
                                    </div>
                                    <div className="text-gray-700 font-black text-xs">VS</div>
                                    <div className="flex flex-col items-center">
                                        <img src={item.movie2_image} alt="" className="w-8 h-12 object-cover rounded" />
                                        <span className="text-[10px] text-gray-500 mt-1 max-w-[60px] truncate">{item.movie2_title}</span>
                                    </div>
                                </div>
                            )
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
                                    {item.is_active ? 'Active' : 'Closed'}
                                </button>
                            )
                        },
                        {
                            header: 'Actions',
                            cell: (item) => (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="p-2 text-gray-500 hover:text-white transition-colors"
                                        title="Edit Debate"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <Link
                                        href={`/admin/debates/${item.id}`}
                                        className="p-2 text-gray-500 hover:text-purple-400 transition-colors"
                                        title="View Comments"
                                    >
                                        <MessageCircle size={18} />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                                        title="Delete Debate"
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
