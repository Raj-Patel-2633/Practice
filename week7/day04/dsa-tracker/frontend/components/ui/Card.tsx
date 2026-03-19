import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card = ({ children, className = '', hover = true }: CardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
            className={`
        bg-[#0D0D0E] border border-white/[0.08] rounded-xl overflow-hidden
        ${hover ? 'hover:border-white/[0.15] hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)]' : ''}
        ${className}
      `}
        >
            {children}
        </motion.div>
    );
};

export const GlassCard = ({ children, className = '' }: CardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
        bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] rounded-2xl
        ${className}
      `}
        >
            {children}
        </motion.div>
    );
};
