import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Shield, Bell, Terminal } from 'lucide-react';

const Settings = () => {
    const sections = [
        { title: 'Profile', desc: 'Display name, avatar, and persona.', icon: User },
        { title: 'Security', desc: 'Authentication, sessions, and multi-factor.', icon: Shield },
        { title: 'Notifications', desc: 'Alerts, reminders, and digest settings.', icon: Bell },
        { title: 'Preferences', desc: 'Theme, editor bindings, and workspace.', icon: Terminal },
    ];

    return (
        <div className="space-y-10">
            <header>
                <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Workspace Settings</h1>
                <p className="text-zinc-500 text-sm">Configure your personal development environment.</p>
            </header>

            <div className="max-w-3xl space-y-6">
                {sections.map((section, i) => (
                    <Card key={i} className="p-6 flex items-center justify-between group">
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center text-zinc-500 group-hover:text-white transition-colors">
                                <section.icon className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-sm font-bold text-white uppercase tracking-tight">{section.title}</h3>
                                <p className="text-xs text-zinc-500 font-medium">{section.desc}</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Modify</Button>
                    </Card>
                ))}
            </div>

            <div className="pt-10 flex gap-4">
                <Button variant="outline">Reset Defaults</Button>
                <Button>Synchronize Config</Button>
            </div>
        </div>
    );
};

export default Settings;
