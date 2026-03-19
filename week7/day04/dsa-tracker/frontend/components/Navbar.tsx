import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const Navbar = () => {
    const { user } = useAuth();

    return (
        <nav className="h-14 border-b border-white/[0.05] bg-black/50 backdrop-blur-md fixed top-0 right-0 left-64 z-40 px-6 flex items-center justify-between">
            <div className="flex items-center gap-4 text-zinc-500 text-xs font-medium">
                <span>Home</span>
                <span className="text-zinc-700">/</span>
                <span className="text-zinc-300">Overview</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative group hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 transition-colors group-focus-within:text-indigo-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-white/[0.03] border border-white/[0.05] rounded-md py-1.5 pl-9 pr-3 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-white/[0.1] transition-all w-48 focus:w-64"
                    />
                </div>

                <div className="flex items-center gap-1">
                    <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                        <Bell className="w-4 h-4" />
                    </button>
                </div>

                <div className="h-4 w-[1px] bg-white/[0.05]"></div>

                <div className="flex items-center gap-3 pl-2">
                    <span className="text-xs font-semibold text-zinc-300 hidden md:block">
                        {user?.name || 'Developer'}
                    </span>
                    <div className="w-7 h-7 bg-white/[0.05] border border-white/[0.1] rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-zinc-400" />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
