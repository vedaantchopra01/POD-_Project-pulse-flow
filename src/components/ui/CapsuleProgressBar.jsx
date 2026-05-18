import React from 'react';
import { useTheme } from '../providers/ThemeProvider';

export default function CapsuleProgressBar({ total = 10, taken = 0 }) {
    const { t } = useTheme();
    const displayTaken = Math.min(taken, total);
    const remaining = Math.max(total - displayTaken, 0);
    const percentage = total > 0 ? Math.round((displayTaken / total) * 100) : 0;

    return (
        <section className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border-2 border-soft-sky mb-2" aria-label={t('medicineProgress')}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                <div>
                    <p className="text-sm md:text-base font-black text-success uppercase tracking-wide">{t('medicineProgress')}</p>
                    <h3 className="aaa-hero-number text-text-primary leading-tight">
                        {displayTaken} taken, {remaining} left
                    </h3>
                </div>
                <div className="text-left md:text-right">
                    <span className="inline-flex min-h-[44px] items-center text-xl md:text-2xl font-black text-medical-blue bg-soft-sky border-2 border-medical-blue/20 px-4 py-2 rounded-2xl">
                        {percentage}%
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {Array.from({ length: total }).map((_, idx) => {
                    const isTaken = idx < displayTaken;
                    return (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <div className="relative w-full h-9 md:h-11" aria-hidden="true">
                                <div className={`absolute inset-0 flex rounded-full transition-all duration-500 ${isTaken ? 'opacity-80 scale-95' : 'opacity-100 drop-shadow-md'}`}>
                                    <div className={`w-1/2 h-full rounded-l-full border-y-4 border-l-4 ${isTaken ? 'bg-neutral-200 border-success rotate-[-10deg] translate-x-1 translate-y-1' : 'bg-medical-blue border-medical-blue'}`}></div>
                                    <div className={`w-1/2 h-full rounded-r-full border-y-4 border-r-4 ${isTaken ? 'bg-neutral-100 border-success rotate-[10deg] -translate-x-1 -translate-y-1' : 'bg-white border-medical-blue'}`}></div>
                                </div>

                                {isTaken && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-2 h-[125%] bg-success rounded-full rotate-12 shadow-sm"></div>
                                    </div>
                                )}
                            </div>
                            <span className={`text-xs md:text-sm font-black ${isTaken ? 'text-success' : 'text-text-secondary'}`}>
                                {isTaken ? t('done') : idx + 1}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 h-3 bg-soft-sky rounded-full overflow-hidden border border-medical-blue/20" role="progressbar" aria-valuenow={displayTaken} aria-valuemin="0" aria-valuemax={total}>
                <div className="h-full bg-success rounded-full transition-all duration-700" style={{ width: `${percentage}%` }}></div>
            </div>
        </section>
    );
}
