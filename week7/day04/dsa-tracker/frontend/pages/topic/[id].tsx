import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import {
    ArrowLeft,
    Loader2,
    Code2
} from 'lucide-react';
import api from '@/utils/api';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { ProblemRow } from '@/components/ui/ProblemRow';
import { Skeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

interface Problem {
    _id: string;
    title: string;
    difficulty: string;
    link: string;
    topicId: { _id: string, title: string };
    solved?: boolean;
}

const TopicProblems = () => {
    const router = useRouter();
    const { id } = router.query;
    const { user } = useAuth();

    const [problems, setProblems] = useState<Problem[]>([]);
    const [loading, setLoading] = useState(true);
    const [userProgress, setUserProgress] = useState<any[]>([]);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const [probsRes, progRes] = await Promise.all([
                    api.get(`/problems?topicId=${id}`),
                    user ? api.get(`/progress/${user._id}`) : Promise.resolve({ data: [] })
                ]);

                setProblems(probsRes.data);
                setUserProgress(progRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
                toast.error('Failed to load problems');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, user]);

    const toggleSolved = async (problemId: string, currentStatus: boolean | undefined) => {
        try {
            const { data } = await api.post('/progress/update', {
                problemId,
                solved: !currentStatus,
            });

            setUserProgress(prev => {
                const updated = [...prev];
                const index = updated.findIndex(p => (p.problemId._id || p.problemId) === problemId);
                if (index > -1) {
                    updated[index] = { ...updated[index], solved: !currentStatus };
                } else {
                    updated.push(data);
                }
                return updated;
            });

            if (!currentStatus) {
                toast.success('Problem solved! Keep going 🚀');
            } else {
                toast.success('Problem status updated');
            }
        } catch (err) {
            console.error('Error updating progress:', err);
            toast.error('Failed to update progress');
        }
    };

    const isSolved = (problemId: string) => {
        return userProgress.some(p => (p.problemId._id === problemId || p.problemId === problemId) && p.solved);
    };

    const topicTitle = problems[0]?.topicId?.title || 'Track';
    const solvedCount = problems.filter(p => isSolved(p._id)).length;

    if (loading) {
        return (
            <div className="space-y-10">
                <div className="space-y-4">
                    <Skeleton className="h-4 w-32" />
                    <div className="flex justify-between items-end">
                        <div className="space-y-2">
                            <Skeleton className="h-10 w-48" />
                            <Skeleton className="h-4 w-64" />
                        </div>
                        <Skeleton className="h-12 w-24 rounded-full" />
                    </div>
                </div>
                <Skeleton className="h-[500px] rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="space-y-10">
            <header className="space-y-6">
                <Link href="/sheet" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-all group text-xs font-medium">
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                    <span>Back to Repository</span>
                </Link>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-white">{topicTitle}</h1>
                        <p className="text-zinc-500 text-sm">
                            Implement and optimize {problems.length} core patterns in {topicTitle}.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.05] p-1 pr-6 rounded-full">
                        <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 font-bold text-sm">
                            {problems.length > 0 ? Math.round((solvedCount / problems.length) * 100) : 0}%
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white uppercase tracking-widest">{solvedCount} / {problems.length}</span>
                            <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-[0.2em]">Efficiency</span>
                        </div>
                    </div>
                </div>
            </header>

            <Card className="p-0 border-white/[0.05]">
                <Table headers={['Done', 'Problem', 'Difficulty', 'Solution']}>
                    {problems.map((problem) => (
                        <ProblemRow
                            key={problem._id}
                            id={problem._id}
                            title={problem.title}
                            difficulty={problem.difficulty}
                            link={problem.link}
                            solved={isSolved(problem._id)}
                            onToggle={toggleSolved}
                            onNotes={(id) => toast('Solution vault feature in development...', { icon: '⚒️' })}
                        />
                    ))}
                </Table>
            </Card>

            {problems.length === 0 && (
                <div className="p-20 text-center glass-panel rounded-2xl border border-dashed border-white/10">
                    <Code2 className="w-8 h-8 text-zinc-700 mx-auto mb-4" />
                    <p className="text-sm text-zinc-500 font-medium">No problems indexed for this track yet.</p>
                </div>
            )}
        </div>
    );
};

export default TopicProblems;
