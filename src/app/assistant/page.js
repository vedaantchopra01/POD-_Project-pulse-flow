'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Bot, CheckCircle2, LogIn, Mic, MonitorSmartphone, PhoneOff, ScreenShare, UserRoundCheck, Video } from 'lucide-react';

const MEET_LINK = 'https://meet.google.com/kya-jkvx-jue';

const HELP_STEPS = [
    { label: 'Login help', icon: LogIn },
    { label: 'Add medicine', icon: CheckCircle2 },
    { label: 'Use reminders', icon: MonitorSmartphone },
    { label: 'Show family dashboard', icon: UserRoundCheck },
];

export default function AssistantVideoPage() {
    const router = useRouter();
    const [callStarted, setCallStarted] = useState(false);

    const startMeetCall = () => {
        setCallStarted(true);
        window.location.href = MEET_LINK;
    };

    return (
        <div className="min-h-screen bg-neutral-bg flex flex-col pb-8">
            <header className="sticky top-0 z-10 bg-neutral-bg/95 backdrop-blur-md border-b-4 border-soft-sky">
                <div className="max-w-6xl mx-auto w-full p-5 md:px-8 md:py-6 flex items-center justify-between">
                    <button onClick={() => router.back()} className="min-h-14 px-4 rounded-2xl bg-white border-4 border-soft-sky flex items-center gap-2 text-medical-blue font-black text-xl active:scale-95">
                        <ArrowLeft size={30} strokeWidth={3} /> Back
                    </button>
                    <span className="bg-success text-white rounded-2xl px-4 py-3 text-lg font-black">Agent online</span>
                </div>
            </header>

            <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
                <section className="bg-[#102033] text-white rounded-[2rem] border-4 border-medical-blue/30 min-h-[520px] p-6 md:p-8 flex flex-col justify-between shadow-md">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 rounded-3xl bg-medical-blue flex items-center justify-center">
                                <Bot size={54} strokeWidth={3} />
                            </div>
                            <div>
                                <p className="text-xl font-black text-soft-sky">PulseFlow Video Agent</p>
                                <h1 className="text-3xl md:text-5xl font-black leading-tight">We will guide you step by step</h1>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center py-8">
                        <div className="w-full max-w-[520px] aspect-video rounded-[2rem] bg-white/10 border-4 border-white/20 flex flex-col items-center justify-center text-center p-6">
                            <div className="w-28 h-28 rounded-full bg-white text-medical-blue flex items-center justify-center mb-5">
                                <Video size={70} strokeWidth={3} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black">{callStarted ? 'Video call connected' : 'Ready to start video help'}</h2>
                            <p className="text-base md:text-lg font-bold text-white/75 mt-3">
                                {callStarted ? 'Agent can help with login, medicine upload, and reminders.' : 'Tap the green button to connect with a helper.'}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <button className="min-h-[76px] rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center gap-2 text-lg font-black">
                            <Mic size={32} /> Mic
                        </button>
                        <button className="min-h-[76px] rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center gap-2 text-lg font-black">
                            <ScreenShare size={32} /> Share
                        </button>
                        <button onClick={() => setCallStarted(false)} className="min-h-[76px] rounded-2xl bg-danger flex items-center justify-center gap-2 text-lg font-black">
                            <PhoneOff size={32} /> End
                        </button>
                    </div>
                </section>

                <aside className="flex flex-col gap-4">
                    <section className="bg-white rounded-[2rem] border-4 border-success/25 p-5 md:p-6 shadow-sm">
                        <h2 className="text-2xl font-black text-text-primary leading-tight">What can the agent do?</h2>
                        <div className="mt-5 flex flex-col gap-3">
                            {HELP_STEPS.map((step) => {
                                const Icon = step.icon;
                                return (
                                    <div key={step.label} className="min-h-[86px] bg-soft-sky rounded-2xl p-4 flex items-center gap-4 border-2 border-medical-blue/20">
                                        <div className="w-14 h-14 rounded-2xl bg-white text-medical-blue flex items-center justify-center">
                                            <Icon size={34} strokeWidth={3} />
                                        </div>
                                        <span className="text-xl font-black text-text-primary">{step.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <button onClick={startMeetCall} className="min-h-[96px] bg-success text-white rounded-[2rem] px-6 flex items-center justify-center gap-4 text-2xl font-black shadow-md active:scale-[0.98]">
                        <Video size={54} strokeWidth={3} />
                        Join Google Meet
                    </button>

                    <button onClick={() => router.push('/dashboard')} className="min-h-[80px] bg-white text-medical-blue border-4 border-soft-sky rounded-[2rem] px-6 text-xl font-black active:scale-[0.98]">
                        Return to dashboard
                    </button>
                </aside>
            </main>
        </div>
    );
}
