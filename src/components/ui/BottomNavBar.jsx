'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Home, Pill, Ambulance, User } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

export default function BottomNavBar({ activeTab = 'home' }) {
    const router = useRouter();
    const { t } = useTheme();
    const tabs = [
        { id: 'home', icon: Home, label: t('home') },
        { id: 'medicines', icon: Pill, label: t('medicines') },
        { id: 'emergency', icon: Ambulance, label: t('emergency'), isDanger: true },
        { id: 'nominee', icon: User, label: t('family') }
    ];

    const handleTabChange = (id) => {
        if (id === 'home') router.push('/dashboard');
        else router.push(`/${id}`);
    }

    return (
        <nav className="fixed bottom-0 left-0 w-full bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.10)] pb-2 rounded-t-[2rem] border-t-4 border-soft-sky z-50" aria-label="Main navigation">
            <div className="flex justify-around items-center min-h-[92px] px-2 mt-1 max-w-5xl mx-auto">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;

                    if (tab.isDanger) {
                        return (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                className="flex flex-col items-center justify-center min-w-[92px] min-h-[92px] bg-danger text-white rounded-3xl -mt-10 shadow-lg border-[6px] border-neutral-bg transform active:scale-95 transition-transform"
                                aria-label={tab.label}
                            >
                                <Icon size={40} strokeWidth={3} />
                                <span className="text-[14px] font-black mt-1 leading-none">{tab.label}</span>
                            </button>
                        );
                    }

                    return (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`flex flex-col items-center justify-center min-w-[78px] min-h-[78px] gap-1 transition-colors rounded-2xl border-4 ${isActive ? 'text-medical-blue bg-soft-sky border-medical-blue/20 font-black' : 'text-text-secondary bg-white border-transparent font-bold'}`}
                            aria-label={tab.label}
                        >
                            <Icon size={34} strokeWidth={3} />
                            <span className="text-[15px] leading-none">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
