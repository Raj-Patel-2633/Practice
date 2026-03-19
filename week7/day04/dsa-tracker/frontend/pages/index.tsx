import Link from 'next/link';
import { Code2, ArrowRight, Zap, Stars, Layout, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="bg-[#000000] text-white min-h-screen selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Subtle Noise Texture & Glows */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 mb-8 bg-white/[0.03] border border-white/[0.08] px-4 py-1.5 rounded-full"
          >
            <Zap className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20" />
            <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-[0.2em]">Scale your technical depth</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tight text-white leading-[1.05]"
          >
            Engineer your <br />
            <span className="text-zinc-500">interview success.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed"
          >
            Advanced tracking for serious developers. Master patterns, track progress,
            and build your personal vault across 450+ curated DSA challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/register">
              <Button size="lg" className="rounded-full shadow-2xl shadow-indigo-500/10">
                Get Started <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="rounded-full">
                Member Login
              </Button>
            </Link>
          </motion.div>

          {/* Abstract Dashboard Mockup Component */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-24 w-full max-w-5xl bg-[#0D0D0E] border border-white/[0.05] rounded-t-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-2 relative"
          >
            <div className="bg-[#050505] rounded-t-xl overflow-hidden border border-white/[0.03] h-[400px] flex">
              <div className="w-48 border-r border-white/[0.03] p-6 space-y-4 hidden md:block">
                <div className="w-full h-8 bg-white/[0.03] rounded opacity-50"></div>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-4 bg-white/[0.02] rounded"></div>)}
                </div>
              </div>
              <div className="flex-1 p-8 text-left space-y-8">
                <div className="flex justify-between">
                  <div className="w-32 h-6 bg-white/[0.03] rounded opacity-50"></div>
                  <div className="w-24 h-6 bg-white/[0.03] rounded opacity-50"></div>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/[0.02] border border-white/[0.03] rounded-xl"></div>)}
                </div>
                <div className="h-48 bg-white/[0.02] border border-white/[0.03] rounded-xl flex items-center justify-center">
                  <ActivityIcon className="w-12 h-12 text-zinc-800" />
                </div>
              </div>
            </div>
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent z-20 h-full w-full pointer-events-none"></div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-6 border-t border-white/[0.05]">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Logic Tracking",
              desc: "Don't just solve problems. Track the underlying logic and patterns across 15+ DSA themes.",
              icon: Stars
            },
            {
              title: "Unified Hub",
              desc: "Problems from FAANG-ready sheets like Love Babbar and Striver, centralized in one SaaS UI.",
              icon: Layout
            },
            {
              title: "Neural Persistence",
              desc: "Save your unique insights and code snippets for high-pressure technical screenings.",
              icon: CheckCircle2
            }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4 text-center md:text-left"
            >
              <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400 mb-6 mx-auto md:mx-0">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight italic uppercase">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-48 px-6 text-center bg-gradient-to-b from-transparent to-[#080808]">
        <div className="max-w-2xl mx-auto space-y-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready to verify your depth?</h2>
          <Link href="/register">
            <Button size="lg" className="rounded-full px-12">Create your workspace</Button>
          </Link>
          <div className="flex items-center justify-center gap-8 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em]">
            <span>Free Tier Active</span>
            <span>&bull;</span>
            <span>No CC Required</span>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/[0.05] text-center">
        <p className="text-zinc-700 text-[10px] font-bold uppercase tracking-[0.4em]">
          DSA TRACKER CORE &copy; 2026 &bull; BUILT FOR THE NEXT GENERATION OF ENGINEERS
        </p>
      </footer>
    </div>
  );
}

const ActivityIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
);
