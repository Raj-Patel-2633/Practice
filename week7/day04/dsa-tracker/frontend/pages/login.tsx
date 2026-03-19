import Link from 'next/link';
import { Mail, Lock, LogIn, ArrowLeft, Code2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/utils/api';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import toast from 'react-hot-toast';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data);
            toast.success('Successfully authenticated');
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Invalid credentials';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-black min-h-screen flex items-center justify-center p-6 bg-deep">
            <div className="max-w-[400px] w-full space-y-8">
                <div className="text-center space-y-6">
                    <div className="w-12 h-12 bg-white/[0.05] border border-white/[0.1] rounded-xl flex items-center justify-center mx-auto shadow-2xl">
                        <Code2 className="text-white w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back</h1>
                        <p className="text-sm text-zinc-500">Sign in to your DSA workspace</p>
                    </div>
                </div>

                <Card className="p-8 border-white/[0.05] bg-[#0A0A0B]/80 backdrop-blur-sm" hover={false}>
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-xs mb-6 text-center font-medium">
                            {error}
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Work Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    required
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/[0.1] transition-all placeholder:text-zinc-700 font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Access Key</label>
                                <Link href="#" className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest">Forgot?</Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/[0.1] transition-all placeholder:text-zinc-700 font-medium"
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            loading={loading}
                            className="w-full mt-4 h-11"
                        >
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/[0.05] text-center">
                        <p className="text-zinc-500 text-xs">
                            Don't have an account? {' '}
                            <Link href="/register" className="text-white font-semibold hover:text-indigo-400 transition-colors">Sign up</Link>
                        </p>
                    </div>
                </Card>

                <Link href="/" className="flex items-center justify-center gap-2 text-zinc-600 hover:text-white transition-colors text-xs font-medium">
                    <ArrowLeft className="w-3 h-3" /> Back to homepage
                </Link>
            </div>
        </div>
    );
}
