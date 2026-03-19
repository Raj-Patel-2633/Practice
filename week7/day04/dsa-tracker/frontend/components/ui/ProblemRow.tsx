import { ExternalLink, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { Badge } from './Badge';
import { TableRow, TableCell } from './Table';

interface ProblemRowProps {
    id: string;
    title: string;
    difficulty: string;
    link: string;
    solved: boolean;
    onToggle: (id: string, current: boolean) => void;
    onNotes: (id: string) => void;
}

export const ProblemRow = ({
    id,
    title,
    difficulty,
    link,
    solved,
    onToggle,
    onNotes
}: ProblemRowProps) => {
    return (
        <TableRow>
            <TableCell>
                <button
                    onClick={() => onToggle(id, solved)}
                    className={`
            w-9 h-4.5 rounded-full relative transition-all duration-300
            ${solved ? 'bg-indigo-600' : 'bg-zinc-800'}
          `}
                >
                    <div className={`
            absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all duration-300
            ${solved ? 'left-5' : 'left-0.5'}
          `} />
                </button>
            </TableCell>

            <TableCell>
                <Link href={link} target="_blank" className="flex items-center gap-2 group/title">
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-indigo-400 transition-colors">
                        {title}
                    </span>
                    <ExternalLink className="w-3 h-3 text-zinc-600 opacity-0 group-hover:opacity-100 transition-all" />
                </Link>
            </TableCell>

            <TableCell>
                <Badge
                    label={difficulty}
                    variant={difficulty === 'Hard' ? 'error' : difficulty === 'Medium' ? 'warning' : 'success'}
                />
            </TableCell>

            <TableCell className="text-center">
                <button
                    onClick={() => onNotes(id)}
                    className="p-2 text-zinc-600 hover:text-white transition-colors"
                >
                    <MessageSquare className="w-4 h-4" />
                </button>
            </TableCell>
        </TableRow>
    );
};
