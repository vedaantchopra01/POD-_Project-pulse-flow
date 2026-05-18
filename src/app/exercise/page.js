'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Footprints, Wind, Coffee, PersonStanding, Flame, CheckCircle2, PlayCircle } from 'lucide-react';
import BottomNavBar from '@/components/ui/BottomNavBar';
import Card from '@/components/ui/Card';

export default function ExercisePage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('home'); // or 'exercise' if in another tab
    const stepCount = 10000;
    const stepGoal = 10000;
    const stepPercentage = Math.min((stepCount / stepGoal) * 100, 100);

    const activities = [
        { title: 'Morning Stretch', duration: '7 mins', done: true, icon: PersonStanding, color: 'text-orange-500', bg: 'bg-orange-100' },
        { title: 'Chair Yoga', duration: '15 mins', done: false, icon: Flame, color: 'text-rose-500', bg: 'bg-rose-100' },
        { title: 'Breathing Ex.', duration: '10 mins', done: false, icon: Wind, color: 'text-blue-500', bg: 'bg-blue-100' },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg pb-28">
            {/* Header */}
            <header className="p-6 pt-10 sticky top-0 bg-neutral-bg/90 backdrop-blur-md z-10 shadow-sm border-b border-soft-sky">
                <h1 className="text-3xl font-extrabold text-medical-blue tracking-tight">Stay Active Today</h1>
                <p className="text-xl text-text-secondary mt-1 font-medium">Keep moving for a healthier you.</p>
            </header>

            <div className="flex-1 px-4 py-6 w-full max-w-3xl mx-auto flex flex-col gap-6">

                {/* Step Progress & Reward */}
                <Card className={`relative overflow-hidden ${stepCount >= stepGoal ? 'bg-success/10 border-2 border-success/30' : 'bg-white'}`}>
                    {stepCount >= stepGoal && (
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-success/20 rounded-full blur-3xl"></div>
                    )}
                    <div className="flex items-center gap-6 relative z-10">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="48" cy="48" r="40" className="stroke-soft-sky bg-transparent" strokeWidth="12" fill="none" />
                                <circle
                                    cx="48" cy="48" r="40"
                                    className={`stroke-success bg-transparent transition-all duration-1000`}
                                    strokeWidth="12" fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray="251"
                                    strokeDashoffset={251 - (251 * stepPercentage) / 100}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <Footprints size={28} className="text-success" />
                            </div>
                        </div>

                        <div className="flex-1">
                            <h2 className="text-2xl font-extrabold text-text-primary">{stepCount.toLocaleString()}</h2>
                            <p className="text-lg text-text-secondary font-medium">/ {stepGoal.toLocaleString()} steps</p>
                        </div>
                    </div>

                    {stepCount >= stepGoal && (
                        <div className="mt-6 bg-white p-4 rounded-2xl shadow-sm border border-success/20 animate-in slide-in-from-bottom-4 flex items-start gap-4">
                            <div className="bg-[#FFE4CC] p-3 rounded-full text-[#D2691E] mt-1 shrink-0">
                                <Coffee size={28} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-text-primary leading-tight mb-1">🎉 FREE cup of tea!</h3>
                                <p className="text-md text-text-secondary mb-2">Show this code at any Chaayos outlet:</p>
                                <div className="inline-block bg-[#FFF8E1] px-4 py-2 font-mono font-bold text-[#D2691E] border-2 border-[#FFE4CC] border-dashed rounded-lg text-lg tracking-widest">
                                    PULSE2026
                                </div>
                            </div>
                        </div>
                    )}
                </Card>

                {/* Exercises */}
                <div>
                    <h2 className="text-2xl font-extrabold text-medical-blue mb-4">Your Daily Plan</h2>
                    <div className="flex flex-col gap-4">
                        {activities.map((act, index) => (
                            <Card key={index} className={`!p-4 ${act.done ? 'opacity-60 bg-neutral-100' : 'bg-white hover:border-medical-blue border-2 border-transparent cursor-pointer'}`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-4 rounded-full ${act.bg} ${act.color}`}>
                                            <act.icon size={28} />
                                        </div>
                                        <div>
                                            <h3 className={`text-xl font-bold ${act.done ? 'line-through text-text-secondary' : 'text-text-primary'}`}>{act.title}</h3>
                                            <p className="text-lg text-text-secondary font-medium mt-1">{act.duration}</p>
                                        </div>
                                    </div>
                                    {act.done ? (
                                        <CheckCircle2 size={36} className="text-success" />
                                    ) : (
                                        <button className="text-medical-blue bg-soft-sky p-3 rounded-full active:scale-95 transition-transform">
                                            <PlayCircle size={32} />
                                        </button>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

            </div>

            <BottomNavBar activeTab={activeTab} onTabChange={(tab) => {
                setActiveTab(tab);
                router.push(tab === 'home' ? '/dashboard' : `/${tab}`);
            }} />
        </div>
    );
}
