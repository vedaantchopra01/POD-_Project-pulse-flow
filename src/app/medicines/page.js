'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Clock, Moon, Pill, Plus, Sun } from 'lucide-react';
import BottomNavBar from '@/components/ui/BottomNavBar';
import Card from '@/components/ui/Card';
import CapsuleProgressBar from '@/components/ui/CapsuleProgressBar';
import MedicineAnimation from '@/components/ui/MedicineAnimation';
import { DEFAULT_MEDICINES, medicineKey } from '@/lib/medicines';

export default function MedicinesPage() {
    const router = useRouter();
    const [medicines, setMedicines] = useState(DEFAULT_MEDICINES);
    const [takenIds, setTakenIds] = useState([]);
    const [currentTime, setCurrentTime] = useState('');
    const [animatingMed, setAnimatingMed] = useState(false);
    const [medToMark, setMedToMark] = useState(null);

    useEffect(() => {
        const updateTime = () => setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        updateTime();
        const timer = setInterval(updateTime, 1000);

        const storageTimer = setTimeout(() => {
            const savedMedicines = JSON.parse(localStorage.getItem('pulseflow_medicines') || '[]');
            setMedicines(savedMedicines.length ? savedMedicines : DEFAULT_MEDICINES);

            const todayKey = new Date().toISOString().slice(0, 10);
            const savedProgress = JSON.parse(localStorage.getItem('pulseflow_taken_today') || '{}');
            setTakenIds(savedProgress.date === todayKey ? savedProgress.ids || [] : []);
        }, 0);

        return () => {
            clearInterval(timer);
            clearTimeout(storageTimer);
        };
    }, []);

    const takenCount = Math.min(takenIds.length, medicines.length);
    const nextMedicineIndex = useMemo(() => {
        return medicines.findIndex((medicine, index) => !takenIds.includes(medicineKey(medicine, index)));
    }, [medicines, takenIds]);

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
            <header className="sticky top-0 bg-neutral-bg/95 backdrop-blur-md z-10 border-b-4 border-soft-sky">
                <div className="p-5 md:px-8 md:py-6 max-w-6xl mx-auto w-full flex items-center justify-between gap-4">
                    <button onClick={() => router.back()} className="min-h-14 px-4 rounded-2xl bg-white border-4 border-soft-sky flex items-center gap-2 text-medical-blue font-black text-xl active:scale-95">
                        <ArrowLeft size={30} strokeWidth={3} /> Back
                    </button>
                    <div className="flex items-center gap-2 bg-white border-4 border-success/20 rounded-2xl px-4 py-3 text-xl font-black text-success">
                        <Clock size={28} strokeWidth={3} /> {currentTime}
                    </div>
                </div>
            </header>

            <main className="flex-1 px-4 md:px-8 py-5 md:py-8 w-full max-w-6xl mx-auto flex flex-col gap-6">
                <section className="bg-white border-2 border-soft-sky rounded-3xl p-5 md:p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-medical-blue text-white flex items-center justify-center shrink-0">
                            <Pill size={40} strokeWidth={3} />
                        </div>
                        <div>
                            <p className="text-base font-black text-medical-blue">Simple medicine list</p>
                            <h1 className="text-2xl md:text-3xl font-black text-text-primary leading-tight">Tap green after taking medicine</h1>
                        </div>
                    </div>
                </section>

                <CapsuleProgressBar total={medicines.length} taken={takenCount} />

                <section className="flex flex-col gap-4">
                    <h2 className="text-2xl md:text-3xl font-black text-text-primary">All doses today</h2>

                    {medicines.length === 0 && (
                        <div className="text-center p-8 text-text-secondary font-bold text-2xl bg-white rounded-[1.75rem] border-4 border-soft-sky">No medicines found.</div>
                    )}

                    {medicines.map((medicine, index) => {
                        const id = medicineKey(medicine, index);
                        const isTaken = takenIds.includes(id);
                        const isNext = index === nextMedicineIndex;
                        const Icon = medicine.icon === 'moon' ? Moon : Sun;

                        return (
                            <Card key={id} className={`!rounded-3xl border-2 !p-4 ${isTaken ? 'border-success bg-green-50' : isNext ? 'border-warning bg-[#FFFAE8]' : 'border-soft-sky bg-white'}`}>
                                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${isTaken ? 'bg-success text-white' : isNext ? 'bg-warning text-white' : 'bg-soft-sky text-medical-blue'}`}>
                                        {isTaken ? <CheckCircle2 size={40} strokeWidth={3} /> : <Icon size={40} strokeWidth={3} />}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-2">
                                            <span className="inline-flex items-center gap-2 bg-white border border-soft-sky rounded-xl px-3 py-1 text-sm font-black text-text-primary">
                                                <Clock size={18} /> {medicine.time || 'Today'}
                                            </span>
                                            {isNext && !isTaken && <span className="bg-warning text-white rounded-xl px-3 py-1 text-sm font-black">Next</span>}
                                            {isTaken && <span className="bg-success text-white rounded-xl px-3 py-1 text-sm font-black">Taken</span>}
                                        </div>
                                        <h3 className="text-xl md:text-2xl font-black text-text-primary leading-tight">{medicine.name}</h3>
                                        <p className="text-sm md:text-base text-text-secondary font-bold mt-1">{medicine.detail}</p>
                                    </div>

                                    <button
                                        onClick={() => markTaken(medicine, index)}
                                        disabled={isTaken}
                                        className={`min-h-[60px] lg:min-w-[150px] rounded-2xl px-4 flex items-center justify-center gap-2 text-base font-black active:scale-[0.98] ${isTaken ? 'bg-green-100 text-success border-2 border-success' : 'bg-success text-white shadow-sm'}`}
                                    >
                                        <CheckCircle2 size={28} strokeWidth={3} />
                                        {isTaken ? 'Done' : 'I took it'}
                                    </button>
                                </div>
                            </Card>
                        );
                    })}
                </section>

                <button onClick={() => router.push('/upload')} className="bg-medical-blue text-white rounded-[1.75rem] p-5 min-h-[88px] flex items-center justify-center gap-3 text-xl font-black shadow-md active:scale-[0.98]">
                    <Plus size={42} strokeWidth={3} />
                    Add new medicine
                </button>
            </main>

            <MedicineAnimation show={animatingMed} onComplete={finishMarkTaken} />
            <BottomNavBar activeTab="medicines" />
        </div>
    );
}
