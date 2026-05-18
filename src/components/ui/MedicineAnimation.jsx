'use client';
import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function MedicineAnimation({ show, onComplete }) {
    const [render, setRender] = useState(false);

    useEffect(() => {
        if (show) {
            const renderTimer = setTimeout(() => setRender(true), 0);
            const timer = setTimeout(() => {
                setRender(false);
                if (onComplete) onComplete();
            }, 2500); // 2.5s celebration duration
            return () => {
                clearTimeout(renderTimer);
                clearTimeout(timer);
            };
        }
    }, [show, onComplete]);

    if (!render) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative flex flex-col items-center justify-center animate-in zoom-in-50 slide-in-from-bottom-10 duration-500">
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-success/30 blur-3xl rounded-full w-48 h-48 animate-pulse" />
                
                {/* The main checkmark animation */}
                <div className="relative z-10 bg-white p-6 rounded-full shadow-2xl flex items-center justify-center transform transition-transform">
                    <CheckCircle2 size={100} className="text-success fill-green-100 animate-bounce" />
                </div>
                
                {/* Celebration Sparkles */}
                <Sparkles size={50} className="absolute -top-8 -right-8 text-warning animate-spin-slow drop-shadow-md" />
                <Sparkles size={40} className="absolute -bottom-4 -left-8 text-medical-blue animate-pulse drop-shadow-md" />
                <Sparkles size={30} className="absolute -top-2 -left-4 text-healing-teal animate-ping drop-shadow-md" />

                <h2 className="mt-8 text-4xl font-extrabold text-white text-center drop-shadow-lg animate-in slide-in-from-bottom-4 duration-700">
                    Great Job! <br /> <span className="text-2xl font-medium text-soft-sky">Medicine Logged</span>
                </h2>
            </div>
        </div>
    );
}
