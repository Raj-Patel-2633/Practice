import React, { useEffect, useState } from 'react';
import {
    Trophy,
    Target,
    Flame,
    Clock,
    Activity,
    Code2,
    ChevronRight,
    TrendingUp,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/utils/api';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalSolved: 0,
        accuracy: '0%',
        streak: '12 Days',
        timeSpent: '0h'
    });
    const [recentActivity, setRecentActivity] = useState<any[]>([]);
    const [topicStats, setTopicStats] = useState<any[]>([]);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
            return;
        }

        if (user) {
            const fetchDashboardData = async () => {
                try {
                    const [progRes, topicsRes, problemsRes] = await Promise.all([
                        api.get(`/progress/${user._id}`),
                        api.get('/topics'),
                        api.get('/problems')
                    ]);

                    const solvedProgress = progRes.data.filter((p: any) => p.solved);
                    const totalAttempted = progRes.data.length;

                    setStats({
                        totalSolved: solvedProgress.length,
                        accuracy: totalAttempted > 0 ? `${Math.round((solvedProgress.length / totalAttempted) * 100)}%` : '0%',
                        streak: '12 Days',
                        timeSpent: `${solvedProgress.length * 0.5}h`
                    });

                    setRecentActivity([...progRes.data]
                        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                        .slice(0, 4));

                    const topTopics = topicsRes.data.map((topic: any) => {
                        const topicProblems = problemsRes.data.filter((p: any) => p.topicId._id === topic._id);
                        const topicSolved = solvedProgress.filter((p: any) => {
                            const probId = p.problemId._id || p.problemId;
                            const prob = problemsRes.data.find((dp: any) => dp._id === probId);
                            return prob && prob.topicId._id === topic._id;
                        });
                        return {
                            ...topic,
                            percentage: topicProblems.length > 0 ? Math.round((topicSolved.length / topicProblems.length) * 100) : 0
                        };
                    }).sort((a: any, b: any) => b.percentage - a.percentage).slice(0, 4);

                    setTopicStats(topTopics);
                } catch (err) {
                    console.error('Error fetching dashboard data:', err);
                    toast.error('Failed to sync workspace');
                } finally {
                    setLoading(false);
                }
            };
            fetchDashboardData();
        }
    }, [user, authLoading]);

    if (authLoading || loading) {
        return <DashboardSkeleton />;
    }

    const statCards = [
        { label: 'Total Solved', value: stats.totalSolved, icon: Trophy, color: 'text-indigo-400' },
        { label: 'Accuracy', value: stats.accuracy, icon: Target, color: 'text-emerald-400' },
        { label: 'Streak', value: stats.streak, icon: Flame, color: 'text-orange-400' },
        { label: 'Est. Time', value: stats.timeSpent, icon: Clock, color: 'text-sky-400' },
    ];

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Overview</h1>
                    <p className="text-zinc-500 text-sm">Welcome back, {user?.name}. Here's your technical progression.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/sheet">
                        <Button variant="outline" size="sm" className="hidden sm:flex">Check Documentation</Button>
                    </Link>
                    <Link href="/sheet">
                        <Button size="sm">Resume Practice</Button>
                    </Link>
                </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat, i) => (
                    <Card key={i} className="p-5 flex flex-col justify-between h-32 group">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">{stat.label}</span>
                            <stat.icon className={`w-4 h-4 ${stat.color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                        </div>
                        <div className="text-2xl font-bold text-white tracking-tight">{stat.value}</div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-0">
                        <div className="p-6 border-b border-white/[0.05] flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Activity className="w-4 h-4 text-indigo-400" />
                                <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
                            </div>
                            <Link href="/sheet">
                                <span className="text-xs text-zinc-500 hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                                    History <ChevronRight className="w-3 h-3" />
                                </span>
                            </Link>
                        </div>

                        <div className="divide-y divide-white/[0.05]">
                            {recentActivity.length > 0 ? recentActivity.map((item, i) => (
                                <div key={i} className="p-5 flex items-center justify-between hover:bg-white/[0.01] transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.05] rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-indigo-400 transition-colors">
                                            <Code2 className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-zinc-200">{item.problemId?.title || 'Unknown Problem'}</h4>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <Badge label={item.problemId?.difficulty || 'N/A'} variant={item.problemId?.difficulty === 'Hard' ? 'error' : item.problemId?.difficulty === 'Medium' ? 'warning' : 'success'} />
                                                <span className="text-[10px] text-zinc-600 font-medium uppercase tracking-wider">{new Date(item.updatedAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`text-[10px] font-bold uppercase tracking-widest ${item.solved ? 'text-emerald-500' : 'text-yellow-500'}`}>
                                        {item.solved ? 'Resolved' : 'In Progress'}
                                    </div>
                                </div>
                            )) : (
                                <div className="p-20 text-center text-zinc-600 font-medium text-sm">Initiate your tracking to see activity.</div>
                            )}
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="p-6">
                        <div className="flex items-center gap-3 mb-8">
                            <TrendingUp className="w-4 h-4 text-indigo-400" />
                            <h3 className="text-sm font-semibold text-white">Focus Track</h3>
                        </div>

                        <div className="space-y-6">
                            {topicStats.map((topic, i) => (
                                <div key={i} className="space-y-2.5">
                                    <div className="flex justify-between items-center text-xs font-medium">
                                        <span className="text-zinc-400 text-xs tracking-tight">{topic.title}</span>
                                        <span className="text-zinc-200">{topic.percentage}%</span>
                                    </div>
                                    <ProgressBar progress={topic.percentage} />
                                </div>
                            ))}

                            {topicStats.length === 0 && (
                                <p className="text-center py-6 text-zinc-600 text-xs italic">Awaiting skill data...</p>
                            )}
                        </div>

                        <Link href="/sheet">
                            <Button variant="secondary" size="md" className="w-full mt-10">Expand Mastery</Button>
                        </Link>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-indigo-500/[0.05] to-transparent border-indigo-500/10">
                        <div className="flex items-center gap-3 mb-4">
                            <Trophy className="w-10 h-10 text-indigo-400/80" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2 leading-tight">Mastery Rank: Apprentice</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed mb-6">
                            Advance your technical depth. Solve more difficult problems to unlock refined ranks.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-medium text-indigo-400">
                            <Activity className="w-3.5 h-3.5" />
                            <span>Next goal: Warrior II</span>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
