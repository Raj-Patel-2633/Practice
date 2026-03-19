interface BadgeProps {
    label: string;
    variant?: 'success' | 'warning' | 'error' | 'info';
}

export const Badge = ({ label, variant = 'info' }: BadgeProps) => {
    const variants = {
        success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
        warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        error: 'bg-red-500/10 text-red-500 border-red-500/20',
        info: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${variants[variant]}`}>
            {label}
        </span>
    );
};
