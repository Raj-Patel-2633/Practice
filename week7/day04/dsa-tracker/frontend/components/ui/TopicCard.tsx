import { motion } from 'framer-motion';
import { Card } from './Card';
import { ProgressBar } from './ProgressBar';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface TopicCardProps {
    id: string;
    title: string;
    count: number;
    solved: number;
    percentage: number;
}

export const TopicCard = ({ id, title, count, solved, percentage }: TopicCardProps) => {
    return (
        <Link href={`/topic/${id}`}>
            <Card className="p-6 group cursor-pointer h-full border-white/[0.03] hover:border-indigo-500/20">
                <div className="flex items-start justify-between mb-6">
                    <div className="w-10 h-10 bg-white/[0.03] border border-white/[0.05] rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-indigo-400 transition-colors">
                        <span className="text-lg font-bold">{title[0]}</span>
                    </div>
                    <div className="text-right">
                        <div className="text-lg font-bold text-white tracking-tight">{percentage}%</div>
                        <div className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">Complete</div>
                    </div>
                </div>

                <div className="flex-1 mb-6">
                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{title}</h3>
                    <p className="text-zinc-500 text-xs font-medium">
                        {count} curated problems
                    </p>
                </div>

                <div className="space-y-3">
                    <ProgressBar progress={percentage} />
                    <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">{solved} solved</span>
                        <div className="flex items-center gap-1 text-[9px] font-bold text-zinc-500 group-hover:text-white transition-colors uppercase tracking-widest">
                            Track <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );
};
