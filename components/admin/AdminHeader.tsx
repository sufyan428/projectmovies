'use client';

import { LogOut, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/router';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';

export default function AdminHeader() {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setEmail(user.email || 'Admin');
            }
        };
        getUser();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    return (
        <header className="bg-gray-900 border-b border-gray-800 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="text-gray-400 text-sm">
                Welcome back, <span className="text-white font-medium">{email}</span>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                    <LogOut size={16} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
}
