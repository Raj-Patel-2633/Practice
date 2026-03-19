import { motion, AnimatePresence, HTMLMotionProps } from 'framer-motion';
import { ReactNode, useState, MouseEvent } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
}

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    className = '',
    onClick,
    ...props
}: ButtonProps) => {
    const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([]);

    const variants = {
        primary: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_4px_20px_rgba(79,70,229,0.2)] active:shadow-none',
        secondary: 'bg-white/10 text-white hover:bg-white/15 active:bg-white/20',
        outline: 'bg-transparent border border-white/10 text-white hover:bg-white/5 hover:border-white/20',
        ghost: 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/5',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-5 py-2.5 text-sm',
        lg: 'px-8 py-4 text-base',
    };

    const handlePointerDown = (e: MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();

        setRipples(prev => [...prev, { x, y, id }]);
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== id));
        }, 600);

        if (onClick) (onClick as any)(e);
    };

    return (
        <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98, y: 0 }}
            onPointerDown={handlePointerDown}
            className={`
        relative overflow-hidden rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
            {...props as any}
        >
            <AnimatePresence>
                {ripples.map(ripple => (
                    <motion.span
                        key={ripple.id}
                        initial={{ scale: 0, opacity: 0.35 }}
                        animate={{ scale: 4, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{
                            position: 'absolute',
                            left: ripple.x,
                            top: ripple.y,
                            width: 20,
                            height: 20,
                            backgroundColor: 'rgba(255, 255, 255, 0.4)',
                            borderRadius: '100%',
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                            zIndex: 0
                        }}
                    />
                ))}
            </AnimatePresence>

            <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                    />
                ) : children}
            </span>
        </motion.button>
    );
};
