'use client';

import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    LayoutDashboard,
    Users,
    Film,
    Star,
    ThumbsDown,
    MessageSquare,
    Users2,
    Map,
    FileText,
    Mail
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Carousel', href: '/admin/carousel', icon: Film },
    { name: 'Edits', href: '/admin/edits', icon: Film }, // Added Edits
    { name: 'Top Movies', href: '/admin/movies/top', icon: Star },
    { name: 'Waitlist/Underrated', href: '/admin/movies/underrated', icon: ThumbsDown },
    { name: 'Reviews', href: '/admin/reviews', icon: MessageSquare },
    { name: 'Debates', href: '/admin/debates', icon: Users2 },
    { name: 'Journeys', href: '/admin/journeys', icon: Map },
    { name: 'Blogs', href: '/admin/blogs', icon: FileText },
    { name: 'Newsletter', href: '/admin/newsletter', icon: Mail },
];

export default function AdminSidebar() {
    const router = useRouter();
    const pathname = router.pathname;

    return (
        <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col border-r border-gray-800">
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    Cinephile Admin
                </h1>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive
                                        ? 'bg-purple-600 text-white'
                                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                                        }`}
                                >
                                    <Icon size={20} />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
            <div className="p-4 border-t border-gray-800 text-xs text-gray-500 text-center">
                v1.0.0
            </div>
        </aside>
    );
}
