import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    BookOpen,
    Code2,
    TrendingUp,
    Settings,
    LogOut,
    ChevronRight
} from 'lucide-react';

const Sidebar = () => {
    const router = useRouter();
    const { logout } = useAuth();

    const menuItems = [
        { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { title: 'DSA Sheet', icon: BookOpen, path: '/sheet' },
        { title: 'Topics', icon: Code2, path: '/topics' },
        { title: 'Progress', icon: TrendingUp, path: '/progress' },
        { title: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <div className="w-64 bg-[#080808] border-r border-white/[0.05] h-screen fixed left-0 top-0 flex flex-col z-50">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
                    <Code2 className="text-white w-5 h-5" />
                </div>
                <span className="text-sm font-bold tracking-tight text-white uppercase opacity-80">DSA Tracker</span>
            </div>

            <div className="px-4 py-8 flex-1">
                <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest px-2 mb-4">Perspective</p>
                <div className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.path || router.pathname.startsWith(`${item.path}/`);
                        return (
                            <Link key={item.path} href={item.path}>
                                <div className={`
                  relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group cursor-pointer
                  ${isActive ? 'bg-white/[0.05] text-white shadow-[0_0_1px_rgba(255,255,255,0.1)]' : 'text-zinc-400 hover:text-white hover:bg-white/[0.02]'}
                `}>
                                    <item.icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`} />
                                    <span className="font-medium flex-1">{item.title}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-indicator"
                                            className="absolute left-0 w-1 h-4 bg-indigo-500 rounded-r-full"
                                        />
                                    )}
                                    <ChevronRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'text-indigo-400/50' : 'text-zinc-600'}`} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            <div className="p-4 border-t border-white/[0.05]">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-500 hover:text-white hover:bg-white/[0.02] rounded-lg transition-all"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
