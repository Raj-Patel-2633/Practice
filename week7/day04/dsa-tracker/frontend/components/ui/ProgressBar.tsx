import { motion } from 'framer-motion';

interface ProgressBarProps {
    progress: number;
    color?: string;
    height?: string;
}

export const ProgressBar = ({ progress, color = 'bg-indigo-500', height = 'h-1.5' }: ProgressBarProps) => {
    return (
        <div className={`w-full ${height} bg-white/5 rounded-full overflow-hidden`}>
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${color} rounded-full`}
            />
        </div>
    );
};
