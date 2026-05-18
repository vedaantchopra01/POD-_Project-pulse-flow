'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BellRing, CalendarDays, CheckCircle2, Clock, Footprints, HeartPulse, MessageCircle, PackageCheck, PhoneCall, Pill, Send, ShieldAlert, Sparkles, TrendingUp, UserRoundCheck } from 'lucide-react';
import BottomNavBar from '@/components/ui/BottomNavBar';
import Card from '@/components/ui/Card';
import { useTheme } from '@/components/providers/ThemeProvider';
import { DEFAULT_MEDICINES, getRefillGroups } from '@/lib/medicines';

export default function NomineeDashboard() {
    const router = useRouter();
    const { t } = useTheme();
    const [user, setUser] = useState({ firstName: 'Ramesh', emergencyPhone: '9876543210' });
    const [medicines, setMedicines] = useState(DEFAULT_MEDICINES);
    const [takenIds, setTakenIds] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            const savedUser = localStorage.getItem('pulseflow_user');
            if (savedUser) setUser(JSON.parse(savedUser));

            const savedMedicines = JSON.parse(localStorage.getItem('pulseflow_medicines') || '[]');
            setMedicines(savedMedicines.length ? savedMedicines : DEFAULT_MEDICINES);

            const todayKey = new Date().toISOString().slice(0, 10);
            const savedProgress = JSON.parse(localStorage.getItem('pulseflow_taken_today') || '{}');
            setTakenIds(savedProgress.date === todayKey ? savedProgress.ids || [] : []);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const takenCount = Math.min(takenIds.length, medicines.length);
    const remainingCount = Math.max(medicines.length - takenCount, 0);
    const completion = medicines.length ? Math.round((takenCount / medicines.length) * 100) : 0;
    const refillGroups = useMemo(() => getRefillGroups(medicines).slice(0, 2), [medicines]);

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg pb-28">
            <header className="sticky top-0 bg-neutral-bg/90 backdrop-blur-xl z-10 border-b-2 border-soft-sky">
                <div className="p-4 md:px-8 md:py-5 max-w-6xl mx-auto w-full flex items-center justify-between gap-4">
                    <button onClick={() => router.back()} className="min-h-12 px-4 rounded-2xl bg-white border-2 border-soft-sky flex items-center gap-2 text-medical-blue font-black text-base active:scale-95">
                        <ArrowLeft size={24} strokeWidth={3} /> {t('back')}
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-text-primary text-white flex items-center justify-center">
                            <UserRoundCheck size={28} strokeWidth={3} />
                        </div>
                        <div className="text-right sm:text-left">
                            <p className="text-sm font-black text-healing-teal leading-none">{t('familyView')}</p>
                            <h1 className="text-xl md:text-2xl font-black text-text-primary leading-tight">{user.firstName || 'Patient'} {t('patientStatus')}</h1>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 px-4 md:px-8 py-5 md:py-8 w-full max-w-6xl mx-auto flex flex-col gap-5">
                <section className="genz-glass rounded-[1.5rem] border-2 border-soft-sky p-5 md:p-7 shadow-sm overflow-hidden">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-soft-sky px-3 py-2 text-sm font-black text-healing-teal">
                                <Sparkles size={18} /> Live care sync
                            </div>
                            <h2 className="mt-4 text-4xl md:text-6xl font-black text-text-primary leading-none">{completion}%</h2>
                            <p className="mt-2 text-lg md:text-xl font-black text-text-secondary">
                                {takenCount} checked in. {remainingCount} still pending today.
                            </p>
                            <div className="mt-5 h-4 bg-white/80 rounded-full overflow-hidden border border-soft-sky">
                                <div className="h-full bg-success rounded-full transition-all duration-700" style={{ width: `${completion}%` }}></div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 lg:w-[360px]">
                            <div className="rounded-2xl bg-white border-2 border-soft-sky p-4">
                                <CheckCircle2 className="text-success mb-3" size={30} />
                                <p className="text-3xl font-black text-text-primary">{takenCount}</p>
                                <p className="text-sm font-black text-text-secondary">Taken</p>
                            </div>
                            <div className="rounded-2xl bg-white border-2 border-soft-sky p-4">
                                <BellRing className="text-warning mb-3" size={30} />
                                <p className="text-3xl font-black text-text-primary">{remainingCount}</p>
                                <p className="text-sm font-black text-text-secondary">To nudge</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button className="bg-text-primary text-white rounded-3xl p-5 min-h-[104px] flex items-center gap-4 text-left shadow-md active:scale-[0.98]">
                        <Send size={36} strokeWidth={3} />
                        <span>
                            <span className="block text-xl font-black">{t('sendReminder')}</span>
                            <span className="block text-sm font-bold text-white/75">Quick WhatsApp-style nudge</span>
                        </span>
                    </button>
                    <a href={`tel:${user.emergencyPhone || ''}`} className="bg-danger text-white rounded-3xl p-5 min-h-[104px] flex items-center gap-4 text-left shadow-md active:scale-[0.98]">
                        <PhoneCall size={36} strokeWidth={3} />
                        <span>
                            <span className="block text-xl font-black">{t('callNow')}</span>
                            <span className="block text-sm font-bold text-white/75">Talk to them directly</span>
                        </span>
                    </a>
                    <button onClick={() => router.push('/medicines')} className="bg-medical-blue text-white rounded-3xl p-5 min-h-[104px] flex items-center gap-4 text-left shadow-md active:scale-[0.98]">
                        <Pill size={36} strokeWidth={3} />
                        <span>
                            <span className="block text-xl font-black">{t('manageMedicines')}</span>
                            <span className="block text-sm font-bold text-white/75">Schedule and refills</span>
                        </span>
                    </button>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-5">
                    <Card className="!rounded-3xl border-2 border-soft-sky bg-white !p-5">
                        <h2 className="text-2xl font-black text-text-primary mb-4 flex items-center gap-3">
                            <TrendingUp size={34} className="text-healing-teal" /> Snapshot
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="bg-red-50 rounded-2xl p-4 border-2 border-danger/15">
                                <p className="text-base font-black text-text-secondary">BP</p>
                                <p className="text-2xl font-black text-danger">132/84</p>
                            </div>
                            <div className="bg-green-50 rounded-2xl p-4 border-2 border-success/15">
                                <p className="text-base font-black text-text-secondary">Steps</p>
                                <p className="text-2xl font-black text-success flex items-center gap-2"><Footprints size={30} /> 6,200</p>
                            </div>
                            <div className="bg-soft-sky rounded-2xl p-4 border-2 border-medical-blue/15">
                                <p className="text-base font-black text-text-secondary">Updated</p>
                                <p className="text-2xl font-black text-medical-blue flex items-center gap-2"><Clock size={30} /> 8:30 AM</p>
                            </div>
                            <div className="bg-yellow-50 rounded-2xl p-4 border-2 border-warning/20">
                                <p className="text-base font-black text-text-secondary">Vibe</p>
                                <p className="text-2xl font-black text-warning">Good</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="!rounded-3xl border-2 border-medical-blue/20 bg-white !p-5">
                        <h2 className="text-2xl font-black text-text-primary mb-4 flex items-center gap-3">
                            <PackageCheck size={34} className="text-medical-blue" /> Refill watch
                        </h2>
                        <div className="flex flex-col gap-3">
                            {refillGroups.map((group) => (
                                <div key={group.date} className="bg-soft-sky border-2 border-medical-blue/20 rounded-2xl p-4">
                                    <div className="flex items-center gap-2 text-lg font-black text-text-primary">
                                        <CalendarDays size={24} className="text-medical-blue" /> {group.date}
                                    </div>
                                    <p className="text-base font-bold text-text-secondary mt-1">
                                        {group.medicines.map((medicine) => medicine.name).join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </section>

                <Card className="!rounded-3xl border-2 border-success/20 bg-green-50 !p-5">
                    <div className="flex items-start gap-4">
                        <MessageCircle size={38} className="text-success shrink-0" />
                        <div>
                            <h2 className="text-2xl font-black text-text-primary">Family feed</h2>
                            <p className="text-base font-bold text-text-secondary mt-1">
                                Clean status, no medical jargon. Check the dashboard, send a gentle reminder, or call only when it actually matters.
                            </p>
                        </div>
                    </div>
                </Card>
            </main>

            <BottomNavBar activeTab="nominee" />
        </div>
    );
}
