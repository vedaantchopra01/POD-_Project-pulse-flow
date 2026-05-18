'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ambulance, ArrowLeft, PhoneCall, MapPin, AlertTriangle } from 'lucide-react';
import BottomNavBar from '@/components/ui/BottomNavBar';
import Button from '@/components/ui/Button';

export default function EmergencyPage() {
    const router = useRouter();
    const [called, setCalled] = useState(false);

    return (
        <div className="flex flex-col min-h-screen bg-danger pb-28 text-white relative">
            {/* Background Pulse Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <header className="p-6 pt-10 sticky top-0 z-20 flex items-center justify-between">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 font-bold text-xl bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm active:bg-white/30 transition-colors"
                >
                    <ArrowLeft size={24} /> Back
                </button>
            </header>

            <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-3xl mx-auto z-10 -mt-10">

                {!called ? (
                    <div className="flex flex-col items-center text-center w-full animate-in zoom-in-95 duration-300">
                        <div className="bg-white text-danger p-8 rounded-full mb-8 shadow-2xl">
                            <Ambulance size={80} strokeWidth={2} />
                        </div>

                        <h1 className="text-4xl font-extrabold mb-4 leading-tight">
                            Are you having a<br />medical emergency?
                        </h1>

                        <p className="text-xl text-white/90 font-medium mb-12">
                            We will call an ambulance and send your GPS location to your family immediately.
                        </p>

                        <div className="flex flex-col gap-6 w-full">
                            <button
                                onClick={() => setCalled(true)}
                                className="w-full bg-white text-danger font-extrabold text-[28px] min-h-[80px] rounded-full shadow-[0_8px_0_#991B1B] active:shadow-[0_0px_0_#991B1B] active:translate-y-2 transition-all flex items-center justify-center gap-4"
                            >
                                <PhoneCall size={32} />
                                YES — CALL NOW
                            </button>

                            <button
                                onClick={() => router.push('/dashboard')}
                                className="w-full bg-transparent border-4 border-white/50 text-white font-bold text-2xl min-h-[64px] rounded-full hover:bg-white/10 active:bg-white/20 transition-all"
                            >
                                No, Go Back
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-center w-full bg-white text-text-primary rounded-3xl p-8 shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
                        <div className="bg-warning/20 text-warning p-6 rounded-full mb-6">
                            <AlertTriangle size={64} strokeWidth={2} />
                        </div>

                        <h2 className="text-3xl font-extrabold text-danger mb-2">Ambulance Dispatched</h2>
                        <p className="text-xl text-text-secondary font-medium mb-6">ETA: 8 Minutes</p>

                        <div className="w-full bg-soft-sky p-4 rounded-2xl mb-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2"><MapPin className="text-medical-blue opacity-20" size={64} /></div>
                            <h3 className="text-lg font-bold text-medical-blue mb-1">Location Shared</h3>
                            <p className="font-medium text-text-primary">123 Sarita Vihar, New Delhi</p>
                            <p className="text-sm text-text-secondary mt-2">Family notified via WhatsApp.</p>
                        </div>

                        <div className="w-full bg-neutral-100 p-5 rounded-2xl text-left border-l-8 border-danger">
                            <h3 className="text-lg font-bold text-text-primary mb-2">Patient Medical ID</h3>
                            <p className="text-md font-bold mb-1">Ramesh Sharma <span className="font-normal">(68 Yrs)</span></p>
                            <p className="text-md text-text-secondary">Blood Group: <strong>B+</strong></p>
                            <p className="text-md text-text-secondary mt-1">Conditions: Diabetes, Hypertension</p>
                        </div>

                        <button
                            onClick={() => router.push('/dashboard')}
                            className="mt-8 text-medical-blue font-bold text-xl py-3 w-full border-2 border-soft-sky rounded-full"
                        >
                            Back to Home
                        </button>
                    </div>
                )}

            </div>

            <div className="absolute bottom-0 w-full bg-white">
                <BottomNavBar activeTab="emergency" onTabChange={(tab) => router.push(`/${tab}`)} />
            </div>
        </div>
    );
}
