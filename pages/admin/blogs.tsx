import { useEffect, useState } from 'react';
import { supabase, Blog } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import ImageUpload from '@/components/admin/ImageUpload';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';

export default function BlogsPage() {
    const [items, setItems] = useState<Blog[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image_url: '',
        content: '',
        author_name: 'Cinephile Admin',
        is_published: true
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from('blogs')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (item: Blog) => {
        setEditingId(item.id);
        setFormData({
            title: item.title,
            description: item.description || '',
            image_url: item.image_url,
            content: item.content,
            author_name: item.author_name || 'Cinephile Admin',
            is_published: item.is_published
        });
        setIsEditing(true);
    };

    const handleAddNew = () => {
        setEditingId(null);
        setFormData({
            title: '',
            description: '',
            image_url: '',
            content: '',
            author_name: 'Cinephile Admin',
            is_published: true
        });
        setIsEditing(true);
    };

    const handleSave = async () => {
        if (!formData.title || !formData.content || !formData.image_url) {
            alert('Title, Content, and Image are required');
            return;
        }

        try {
            if (editingId) {
                // Update
                const { error } = await supabase
                    .from('blogs')
                    .update(formData)
                    .eq('id', editingId);
                if (error) throw error;
            } else {
                // Insert
                const { error } = await supabase
                    .from('blogs')
                    .insert([{ ...formData, published_date: new Date().toISOString() }]);
                if (error) throw error;
            }

            setIsEditing(false);
            fetchItems();
        } catch (error) {
            console.error('Error saving blog:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            const { error } = await supabase.from('blogs').delete().eq('id', id);
            if (error) throw error;
            fetchItems();
        } catch (error) {
            console.error('Error deleting:', error);
        }
    };

    const togglePublish = async (id: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('blogs')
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
                    <h1 className="text-3xl font-bold text-white">Blogs</h1>
                    <button
                        onClick={isEditing ? () => setIsEditing(false) : handleAddNew}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                    >
                        {isEditing ? <X size={20} /> : <Plus size={20} />}
                        {isEditing ? 'Cancel' : 'Add Blog'}
                    </button>
                </div>

                {isEditing && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                        <h2 className="text-xl font-semibold text-white mb-4">{editingId ? 'Edit Blog' : 'New Blog'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                    <input
                                        type="text"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Content * (Markdown supported)</label>
                                    <textarea
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                        rows={8}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Author</label>
                                    <input
                                        type="text"
                                        value={formData.author_name}
                                        onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Cover Image *</label>
                                <ImageUpload
                                    value={formData.image_url}
                                    onChange={(url) => setFormData({ ...formData, image_url: url })}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleSave}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Save size={20} />
                                Save Blog
                            </button>
                        </div>
                    </div>
                )}

                <DataTable<Blog>
                    isLoading={isLoading}
                    data={items}
                    columns={[
                        {
                            header: 'Image',
                            cell: (item) => (
                                <img
                                    src={item.image_url}
                                    alt={item.title}
                                    className="w-24 h-16 object-cover rounded-md"
                                />
                            )
                        },
                        {
                            header: 'Title',
                            accessorKey: 'title',
                            className: 'font-medium text-white'
                        },
                        {
                            header: 'Author',
                            accessorKey: 'author_name'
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
                                    {item.is_published ? 'Published' : 'Draft'}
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
                                        title="Edit Blog"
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
