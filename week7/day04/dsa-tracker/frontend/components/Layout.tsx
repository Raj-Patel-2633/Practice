import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();

    const isAuthPage = ['/login', '/register', '/'].includes(router.pathname);

    const pageVariants = {
        initial: { opacity: 0, y: 8, scale: 0.99 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -8, scale: 0.99 },
    };

    const pageTransition = {
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 0.3
    };

    if (isAuthPage) {
        return (
            <main className="min-h-screen bg-black selection:bg-indigo-500/30 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={router.pathname}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={pageVariants}
                        transition={pageTransition}
                        className="w-full h-full"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        );
    }

    return (
        <div className="flex min-h-screen bg-black text-slate-200 selection:bg-indigo-500/30">
            <Sidebar />
            <div className="flex-1 ml-64 flex flex-col">
                <Navbar />
                <main className="pt-14 flex-1 overflow-x-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={router.pathname}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={pageVariants}
                            transition={pageTransition}
                            className="p-8 max-w-7xl mx-auto w-full"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default Layout;
