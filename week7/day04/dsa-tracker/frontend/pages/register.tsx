import Link from 'next/link';
import { Mail, Lock, User, UserPlus, ArrowLeft, Code2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/utils/api';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import toast from 'react-hot-toast';

export default function Register() {
    const [name, setName] = useState('');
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
            const { data } = await api.post('/auth/register', { name, email, password });
            login(data);
            toast.success('Account created! Welcome aboard 👋');
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Registration failed';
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
                        <h1 className="text-2xl font-bold tracking-tight text-white">Create an account</h1>
                        <p className="text-sm text-zinc-500">To start your DSA tracking journey</p>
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
                            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    required
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/[0.1] transition-all placeholder:text-zinc-700 font-medium"
                                />
                            </div>
                        </div>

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
                            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Access Key</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Minimum 6 characters"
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
                            Sign Up
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/[0.05] text-center">
                        <p className="text-zinc-500 text-xs">
                            Already have an account? {' '}
                            <Link href="/login" className="text-white font-semibold hover:text-indigo-400 transition-colors">Sign in</Link>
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
