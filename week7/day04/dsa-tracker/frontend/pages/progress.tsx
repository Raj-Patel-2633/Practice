import React from 'react';
import { Card } from '@/components/ui/Card';
import { TrendingUp, Activity, BarChart3 } from 'lucide-react';

const Progress = () => {
    return (
        <div className="space-y-10">
            <header>
                <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Progress Analytics</h1>
                <p className="text-zinc-500 text-sm">Detailed breakdown of your technical growth.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 space-y-4">
                    <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
                        <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-tight">Velocity</h3>
                    <p className="text-2xl font-bold text-white tracking-tight">4.2 <span className="text-zinc-600 text-xs font-medium">probs/day</span></p>
                </Card>

                <Card className="p-8 space-y-4">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                        <Activity className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-tight">Active Hours</h3>
                    <p className="text-2xl font-bold text-white tracking-tight">28h <span className="text-zinc-600 text-xs font-medium">this week</span></p>
                </Card>

                <Card className="p-8 space-y-4">
                    <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400">
                        <BarChart3 className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-tight">Completion</h3>
                    <p className="text-2xl font-bold text-white tracking-tight">12% <span className="text-zinc-600 text-xs font-medium">total nodes</span></p>
                </Card>
            </div>

            <Card className="p-20 flex items-center justify-center border-dashed border-white/10 opacity-50">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 italic">Advanced Analytics Engine Initializing...</p>
            </Card>
        </div>
    );
};

export default Progress;
