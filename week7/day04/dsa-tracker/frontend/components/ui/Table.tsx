import { ReactNode } from 'react';

interface TableProps {
    headers: string[];
    children: ReactNode;
}

export const Table = ({ headers, children }: TableProps) => {
    return (
        <div className="w-full overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-white/[0.01] border-b border-white/[0.05]">
                        {headers.map((header, i) => (
                            <th
                                key={i}
                                className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03]">
                    {children}
                </tbody>
            </table>
        </div>
    );
};

interface TableRowProps {
    children: ReactNode;
    className?: string;
}

export const TableRow = ({ children, className = '' }: TableRowProps) => {
    return (
        <tr className={`group hover:bg-white/[0.01] transition-all ${className}`}>
            {children}
        </tr>
    );
};

interface TableCellProps {
    children: ReactNode;
    className?: string;
}

export const TableCell = ({ children, className = '' }: TableCellProps) => {
    return (
        <td className={`px-6 py-4 ${className}`}>
            {children}
        </td>
    );
};
