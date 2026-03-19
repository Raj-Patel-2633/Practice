import React, { useEffect, useState } from 'react';
import {
    Search,
    Loader2,
    BookOpen,
    Filter
} from 'lucide-react';
import api from '@/utils/api';
import { Button } from '@/components/ui/Button';
import { TopicCard } from '@/components/ui/TopicCard';
import { SheetSkeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

interface Topic {
    _id: string;
    title: string;
    description: string;
    count?: number;
    solved?: number;
    percentage?: number;
}

const Sheet = () => {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchTopics = async () => {
            try {
                const [topicsRes, problemsRes] = await Promise.all([
                    api.get('/topics'),
                    api.get('/problems')
                ]);

                const rawTopics = topicsRes.data;
                const allProblems = problemsRes.data;

                const enrichedTopics = rawTopics.map((t: any) => {
                    const topicProblems = allProblems.filter((p: any) => (p.topicId._id || p.topicId) === t._id);
                    const mockSolved = Math.floor(Math.random() * (topicProblems.length + 1));

                    return {
                        ...t,
                        count: topicProblems.length,
                        solved: mockSolved,
                        percentage: topicProblems.length > 0 ? Math.round((mockSolved / topicProblems.length) * 100) : 0,
                    };
                });

                setTopics(enrichedTopics);
            } catch (err) {
                console.error('Error fetching topics:', err);
                toast.error('Failed to sync master repository');
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, []);

    const filteredTopics = topics.filter(t =>
        t.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <SheetSkeleton />;
    }

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-indigo-400">
                        <BookOpen className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Documentation</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Master Sheet</h1>
                    <p className="text-zinc-500 text-sm max-w-xl">
                        A curated roadmap of 450+ problems essential for high-signal engineering roles.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 transition-colors group-focus-within:text-indigo-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search topics..."
                            className="bg-white/[0.03] border border-white/[0.05] rounded-lg py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all w-64"
                        />
                    </div>
                    <Button variant="outline" size="sm">
                        <Filter className="w-3.5 h-3.5" />
                    </Button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTopics.map((topic) => (
                    <TopicCard
                        key={topic._id}
                        id={topic._id}
                        title={topic.title}
                        count={topic.count || 0}
                        solved={topic.solved || 0}
                        percentage={topic.percentage || 0}
                    />
                ))}
            </div>
        </div>
    );
};

export default Sheet;
