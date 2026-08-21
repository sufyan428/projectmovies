import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase, DebateComment, Debate } from '@/lib/supabase';
import DataTable from '@/components/admin/DataTable';
import AdminLayout from '@/components/admin/AdminLayout';
import { Trash2, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

export default function DebateCommentsPage() {
    const router = useRouter();
    const { id } = router.query; // Debate ID
    const [comments, setComments] = useState<DebateComment[]>([]);
    const [debate, setDebate] = useState<Debate | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchDebateAndComments(id as string);
        }
    }, [id]);

    const fetchDebateAndComments = async (debateId: string) => {
        setIsLoading(true);
        try {
            // 1. Fetch Debate Info
            const { data: debateData, error: debateError } = await supabase
                .from('debates')
                .select('*')
                .eq('id', debateId)
                .single();

            if (debateError) throw debateError;
            setDebate(debateData);

            // 2. Fetch Comments
            const { data: commentsData, error: commentsError } = await supabase
                .from('debate_comments')
                .select('*')
                .eq('debate_id', debateId)
                .order('created_at', { ascending: false });

            if (commentsError) throw commentsError;
            setComments(commentsData || []);

        } catch (error) {
            console.error('Error fetching details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (commentId: string) => {
        if (!confirm('Are you sure you want to delete this comment?')) return;
        try {
            const { error } = await supabase.from('debate_comments').delete().eq('id', commentId);
            if (error) throw error;
            // Refresh
            setComments(comments.filter(c => c.id !== commentId));
        } catch (error) {
            console.error('Error deleting comment:', error);
        }
    };

    const toggleVisibility = async (commentId: string, current: boolean) => {
        try {
            const { error } = await supabase
                .from('debate_comments')
                .update({ is_visible: !current })
                .eq('id', commentId);
            if (error) throw error;

            // Optimistic Update
            setComments(comments.map(c =>
                c.id === commentId ? { ...c, is_visible: !current } : c
            ));

        } catch (error) {
            console.error('Error updating visibility', error);
        }
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <Link href="/admin/debates" className="p-2 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors text-white">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Debate Comments</h1>
                        {debate && (
                            <p className="text-gray-400 text-sm">
                                {debate.movie1_title} vs {debate.movie2_title}
                            </p>
                        )}
                    </div>
                </div>

                <DataTable<DebateComment>
                    isLoading={isLoading}
                    data={comments}
                    columns={[
                        {
                            header: 'User',
                            accessorKey: 'user_name',
                            className: 'font-medium text-purple-400'
                        },
                        {
                            header: 'Comment',
                            accessorKey: 'comment_text',
                            className: 'max-w-md text-gray-300'
                        },
                        {
                            header: 'Date',
                            cell: (item) => new Date(item.created_at).toLocaleDateString()
                        },
                        {
                            header: 'Status',
                            cell: (item) => (
                                <button onClick={() => toggleVisibility(item.id, item.is_visible)}>
                                    {item.is_visible ? (
                                        <span className="flex items-center gap-1 text-green-400 text-xs bg-green-900/20 px-2 py-1 rounded-full"><Eye size={12} /> Visible</span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-red-400 text-xs bg-red-900/20 px-2 py-1 rounded-full"><EyeOff size={12} /> Hidden</span>
                                    )}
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
