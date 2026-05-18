'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, BellRing, Bot, CalendarDays, Camera, CheckCircle2, Clock, FileText, HeartPulse, Moon, PackageCheck, PhoneCall, Pill, ShieldAlert, Sun, X } from 'lucide-react';
import BottomNavBar from '@/components/ui/BottomNavBar';
import Card from '@/components/ui/Card';
import CapsuleProgressBar from '@/components/ui/CapsuleProgressBar';
import MedicineAnimation from '@/components/ui/MedicineAnimation';
import { useTheme } from '@/components/providers/ThemeProvider';
import { DEFAULT_MEDICINES, formatRefillDate, getRefillGroups, medicineKey } from '@/lib/medicines';

export default function Dashboard() {
    const router = useRouter();
    const { t } = useTheme();
    const [user, setUser] = useState({ firstName: 'Ramesh', phone: '8178254059' });
    const [medicines, setMedicines] = useState(DEFAULT_MEDICINES);
    const [takenIds, setTakenIds] = useState([]);
    const [animatingMed, setAnimatingMed] = useState(false);
    const [medToMark, setMedToMark] = useState(null);
    const [reminderAlert, setReminderAlert] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            const usr = localStorage.getItem('pulseflow_user');
            if (usr) setUser(JSON.parse(usr));

            const savedMedicines = JSON.parse(localStorage.getItem('pulseflow_medicines') || '[]');
            setMedicines(savedMedicines.length ? savedMedicines : DEFAULT_MEDICINES);

            const todayKey = new Date().toISOString().slice(0, 10);
            const savedProgress = JSON.parse(localStorage.getItem('pulseflow_taken_today') || '{}');
            setTakenIds(savedProgress.date === todayKey ? savedProgress.ids || [] : []);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const nextMedicine = useMemo(() => {
        return medicines.find((medicine, index) => !takenIds.includes(medicineKey(medicine, index)));
    }, [medicines, takenIds]);

    useEffect(() => {
        if (!nextMedicine) {
            const clearReminder = setTimeout(() => setReminderAlert(''), 0);
            return () => clearTimeout(clearReminder);
        }

        const showReminder = () => {
            setReminderAlert(`Reminder: ${nextMedicine.name} at ${nextMedicine.time || 'today'}`);
        };

        const firstReminder = setTimeout(showReminder, 2500);
        const repeatReminder = setInterval(showReminder, 30000);

        return () => {
            clearTimeout(firstReminder);
            clearInterval(repeatReminder);
        };
    }, [nextMedicine]);

    const takenCount = Math.min(takenIds.length, medicines.length);
    const remainingCount = Math.max(medicines.length - takenCount, 0);
    const todaysMedicines = medicines.slice(0, 4);
    const refillGroups = getRefillGroups(medicines).slice(0, 3);
    const firstRefill = refillGroups[0];

    const saveTakenIds = (ids) => {
        const todayKey = new Date().toISOString().slice(0, 10);
        setTakenIds(ids);
        localStorage.setItem('pulseflow_taken_today', JSON.stringify({ date: todayKey, ids }));
    };

    const markTaken = async (medicine, index) => {
        const id = medicineKey(medicine, index);
        if (takenIds.includes(id)) return;

        setAnimatingMed(true);
        setMedToMark({ id, medicine });
    };

    const finishMarkTaken = () => {
        setAnimatingMed(false);
        if (medToMark) {
            saveTakenIds([...takenIds, medToMark.id]);
            setMedToMark(null);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg pb-28">
            <header className="sticky top-0 bg-neutral-bg/95 backdrop-blur-md z-10 border-b-2 border-soft-sky">
                <div className="max-w-6xl mx-auto w-full p-4 md:px-8 md:py-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-medical-blue text-white flex items-center justify-center shadow-sm">
                            <HeartPulse size={28} strokeWidth={3} />
                        </div>
                        <div>
                            <p className="text-sm font-black text-text-secondary leading-none">{t('pulseflow')}</p>
                            <h1 className="text-xl md:text-2xl font-black text-text-primary leading-tight">{t('healthHome')}</h1>
                        </div>
                    </div>
                    <button className="min-w-12 min-h-12 rounded-2xl bg-white border-2 border-soft-sky flex items-center justify-center relative shadow-sm" aria-label="Notifications">
                        <Bell size={28} className="text-text-primary" strokeWidth={3} />
                        <span className="absolute top-2 right-2 w-4 h-4 bg-danger rounded-full border-2 border-white"></span>
                    </button>
                </div>
            </header>

            <main className="flex-1 px-4 md:px-8 py-5 md:py-8 w-full max-w-6xl mx-auto flex flex-col gap-5">
                <section className="bg-white rounded-3xl border-2 border-soft-sky p-4 md:p-6 shadow-sm">
                    <p className="text-sm md:text-base font-extrabold text-medical-blue">{t('goodMorning')}, {user.firstName} Ji</p>
                    <h2 className="text-2xl md:text-3xl font-black text-text-primary leading-tight mt-1">
                        {t('whatNow')}
                    </h2>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                        <button onClick={() => router.push('/medicines')} className="min-h-[56px] bg-success text-white rounded-2xl px-4 flex items-center gap-3 text-left active:scale-[0.98] shadow-sm">
                            <Pill size={28} strokeWidth={3} />
                            <span className="text-base font-black leading-tight">{t('takeMedicine')}</span>
                        </button>
                        <button onClick={() => router.push('/upload')} className="min-h-[56px] bg-medical-blue text-white rounded-2xl px-4 flex items-center gap-3 text-left active:scale-[0.98] shadow-sm">
                            <Camera size={28} strokeWidth={3} />
                            <span className="text-base font-black leading-tight">{t('addMedicine')}</span>
                        </button>
                        <button onClick={() => router.push('/emergency')} className="min-h-[56px] bg-danger text-white rounded-2xl px-4 flex items-center gap-3 text-left active:scale-[0.98] shadow-sm">
                            <PhoneCall size={28} strokeWidth={3} />
                            <span className="text-base font-black leading-tight">{t('emergencyHelp')}</span>
                        </button>
                    </div>
                </section>

                {reminderAlert && (
                    <section className="bg-green-50 border-2 border-success/30 rounded-3xl p-4 flex items-center gap-3 shadow-sm">
                        <div className="w-11 h-11 rounded-2xl bg-success text-white flex items-center justify-center shrink-0">
                            <BellRing size={26} strokeWidth={3} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-black text-text-primary">{t('liveReminder')}</h3>
                            <p className="text-sm md:text-base font-bold text-text-secondary">{reminderAlert}</p>
                        </div>
                        <button onClick={() => setReminderAlert('')} className="w-10 h-10 rounded-xl bg-white border border-success/20 flex items-center justify-center text-success" aria-label="Close reminder">
                            <X size={22} />
                        </button>
                    </section>
                )}

                <CapsuleProgressBar total={medicines.length} taken={takenCount} />

                <section className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-5">
                    <Card className="!rounded-3xl border-2 border-soft-sky bg-white !p-5">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-soft-sky text-medical-blue flex items-center justify-center shrink-0">
                                <PackageCheck size={34} strokeWidth={3} />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-black text-medical-blue uppercase">{t('monthlyReorder')}</p>
                                <h3 className="text-xl md:text-2xl font-black text-text-primary leading-tight">
                                    {t('nextOrder')}: {firstRefill?.date || formatRefillDate(5)}
                                </h3>
                                <p className="text-sm md:text-base font-bold text-text-secondary mt-1">
                                    {t('prescriptionBased')}
                                </p>
                            </div>
                        </div>
                        <div className="mt-4 flex flex-col gap-2">
                            {refillGroups.map((group) => (
                                <div key={group.date} className="bg-neutral-bg border border-soft-sky rounded-2xl p-3">
                                    <div className="flex items-center gap-2 text-base font-black text-text-primary">
                                        <CalendarDays size={22} className="text-medical-blue" /> {group.date}
                                    </div>
                                    <p className="text-sm font-bold text-text-secondary mt-1">
                                        {group.medicines.map((medicine) => medicine.name).join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <section className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-2xl md:text-3xl font-black text-text-primary">{t('todaysMedicines')}</h3>
                            <button onClick={() => router.push('/medicines')} className="min-h-11 px-4 rounded-2xl bg-soft-sky text-medical-blue text-base font-black border border-medical-blue/20">
                                {t('seeAll')}
                            </button>
                        </div>

                        {todaysMedicines.map((medicine, index) => {
                            const id = medicineKey(medicine, index);
                            const isTaken = takenIds.includes(id);
                            const Icon = medicine.icon === 'moon' ? Moon : Sun;

                            return (
                                <Card key={id} className={`!rounded-3xl border-2 !p-4 ${isTaken ? 'border-success bg-green-50' : 'border-soft-sky bg-white'}`}>
                                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${isTaken ? 'bg-success text-white' : 'bg-soft-sky text-medical-blue'}`}>
                                            {isTaken ? <CheckCircle2 size={38} strokeWidth={3} /> : <Icon size={38} strokeWidth={3} />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                                <span className="inline-flex items-center gap-2 bg-white border border-soft-sky rounded-xl px-3 py-1 text-sm font-black text-text-primary">
                                                    <Clock size={18} /> {medicine.time || t('today')}
                                                </span>
                                                {isTaken && <span className="bg-success text-white rounded-xl px-3 py-1 text-sm font-black">{t('taken')}</span>}
                                            </div>
                                            <h4 className="text-xl md:text-2xl font-black text-text-primary leading-tight">{medicine.name}</h4>
                                            <p className="text-sm md:text-base text-text-secondary font-bold mt-1">{medicine.detail}</p>
                                        </div>
                                        <button
                                            onClick={() => markTaken(medicine, index)}
                                            disabled={isTaken}
                                            className={`min-h-[60px] md:min-w-[150px] rounded-2xl px-4 flex items-center justify-center gap-2 text-base font-black active:scale-[0.98] ${isTaken ? 'bg-green-100 text-success border-2 border-success' : 'bg-success text-white shadow-sm'}`}
                                        >
                                            <CheckCircle2 size={26} strokeWidth={3} />
                                            {isTaken ? t('done') : t('tookIt')}
                                        </button>
                                    </div>
                                </Card>
                            );
                        })}
                    </section>

                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="!rounded-3xl border-2 border-warning/40 bg-[#FFFAE8] !p-4">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-warning text-white flex items-center justify-center shrink-0">
                                    <ShieldAlert size={34} strokeWidth={3} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-text-primary leading-tight">{t('nextStep')}</h3>
                                    <p className="text-sm font-bold text-text-secondary mt-1">
                                        {nextMedicine ? `${t('takeMedicine')}: ${nextMedicine.name} (${nextMedicine.time || t('today')}).` : t('allDoneToday')}
                                    </p>
                                </div>
                            </div>
                        </Card>

                            <button onClick={() => router.push('/assistant')} className="bg-medical-blue text-white rounded-3xl p-4 min-h-[92px] flex items-center gap-4 text-left shadow-sm active:scale-[0.98]">
                                <div className="w-12 h-12 rounded-2xl bg-white text-medical-blue flex items-center justify-center shrink-0">
                                    <Bot size={30} strokeWidth={3} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black">{t('videoHelper')}</h4>
                                    <p className="text-sm font-bold text-white/85">{t('websiteHelp')}</p>
                                </div>
                            </button>

                            <button onClick={() => router.push('/report')} className="bg-white border-2 border-healing-teal/30 rounded-3xl p-4 min-h-[92px] flex items-center gap-4 text-left shadow-sm active:scale-[0.98]">
                                <div className="w-12 h-12 rounded-2xl bg-healing-teal text-white flex items-center justify-center shrink-0">
                                    <FileText size={30} strokeWidth={3} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-text-primary">{t('healthReport')}</h4>
                                    <p className="text-sm font-bold text-text-secondary">{remainingCount} {t('medicinesLeftToday')}</p>
                                </div>
                            </button>

                </section>
            </main>

            <MedicineAnimation show={animatingMed} onComplete={finishMarkTaken} />
            <BottomNavBar activeTab="home" />
        </div>
    );
}
