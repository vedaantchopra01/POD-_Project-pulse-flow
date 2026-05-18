'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, FileText, Upload, Stethoscope, Printer, FileDown } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HealthReportPage() {
    const router = useRouter();
    const [view, setView] = useState('upload'); // upload, report
    const [user, setUser] = useState({ firstName: 'RAMESH', lastName: 'SHARMA' });

    React.useEffect(() => {
        const timer = setTimeout(() => {
            const saved = localStorage.getItem('pulseflow_user');
            if (saved) setUser(JSON.parse(saved));
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    if (view === 'report') {
        return (
            <div className="flex flex-col min-h-screen bg-indigo-50 pb-20">
                <header className="p-6 pt-10 sticky top-0 bg-indigo-50/90 backdrop-blur-md z-10 flex justify-between items-center max-w-4xl mx-auto w-full">
                    <button onClick={() => setView('upload')} className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
                        <ArrowLeft size={28} /> Back
                    </button>
                    <button className="bg-indigo-700 text-white p-3 rounded-full">
                        <Printer size={24} />
                    </button>
                </header>

                <div className="flex-1 px-4 py-2 w-full max-w-3xl mx-auto">
                    <div className="bg-white p-6 rounded-3xl shadow-md border-t-8 border-indigo-500">
                        <div className="border-b-2 border-indigo-100 pb-4 mb-4">
                            <h1 className="text-2xl font-extrabold text-indigo-900 leading-tight">HEALTH SUMMARY</h1>
                            <h2 className="text-xl font-bold text-text-primary mt-1 uppercase">
                                {user.firstName} {(user.lastName || '')}
                            </h2>
                            <p className="text-lg text-text-secondary mt-1">Age: 68 | Male | Blood Group: B+</p>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-indigo-700 flex items-center gap-2 mb-2"><Stethoscope size={20} /> Current Medicines</h3>
                            <p className="text-md text-text-primary font-medium bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                                Metformin 500mg, Amlodipine 5mg, Atorvastatin 10mg
                            </p>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-indigo-700 mb-2">Recent Test Results</h3>
                            <ul className="flex flex-col gap-3">
                                <li className="flex flex-col gap-1 bg-red-50 p-3 rounded-xl border-l-4 border-danger">
                                    <span className="font-bold text-danger text-lg flex justify-between">HbA1c: 7.2% <span className="bg-danger text-white text-xs px-2 py-1 rounded-full flex items-center">ELEVATED</span></span>
                                    <span className="text-md text-danger/80">Monitor diet and sugar intake.</span>
                                </li>
                                <li className="flex flex-col gap-1 bg-warning/10 p-3 rounded-xl border-l-4 border-warning">
                                    <span className="font-bold text-warning text-lg">BP: 138/88 mmHg</span>
                                    <span className="text-md text-warning/80">Stage 1 Hypertension</span>
                                </li>
                                <li className="flex flex-col gap-1 bg-success/10 p-3 rounded-xl border-l-4 border-success">
                                    <span className="font-bold text-success text-lg">Cholesterol (LDL): 112 mg/dL</span>
                                    <span className="text-md text-success/80">Near optimal</span>
                                </li>
                            </ul>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-indigo-700 mb-2">X-Ray Findings (Chest)</h3>
                            <p className="text-md text-text-primary font-medium bg-neutral-100 p-4 rounded-xl border border-neutral-200">
                                No significant abnormality detected. Mild cardiomegaly noted — follow up recommended.
                            </p>
                        </div>

                        <div className="bg-indigo-700 text-white p-5 rounded-2xl">
                            <h3 className="text-xl font-bold mb-2">AI Doctor&apos;s Advice</h3>
                            <ul className="list-disc pl-5 text-md font-medium leading-relaxed gap-2 flex flex-col">
                                <li>Blood sugar control needs improvement.</li>
                                <li>BP medication appears effective; continue current dose.</li>
                                <li>Annual eye and kidney checkup recommended.</li>
                            </ul>
                        </div>

                        <button className="w-full mt-6 bg-white border-2 border-indigo-200 text-indigo-700 font-bold text-xl py-4 rounded-full flex justify-center items-center gap-2 active:bg-indigo-50">
                            <FileDown size={24} /> Download PDF
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg pb-28">
            <header className="p-6 pt-10 sticky top-0 bg-neutral-bg/90 backdrop-blur-md z-10">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-medical-blue font-bold text-xl">
                    <ArrowLeft size={28} /> Back
                </button>
            </header>

            <div className="flex-1 px-6 py-4 w-full max-w-sm mx-auto flex flex-col items-center">
                <div className="w-full flex flex-col gap-6 animate-in slide-in-from-bottom-4">
                    <div className="bg-teal-100 text-healing-teal w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-2">
                        <FileText size={48} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-medical-blue leading-tight text-center">My Health Report</h1>
                    <p className="text-xl text-text-secondary font-medium text-center">Upload your X-rays, blood tests, or lab reports to get a simple summary.</p>

                    <button onClick={() => setView('report')} className="bg-white border-4 border-dashed border-medical-blue/40 hover:border-medical-blue hover:bg-soft-sky flex flex-col items-center justify-center w-full min-h-[200px] rounded-3xl mt-6 transition-all active:scale-95 group">
                        <div className="bg-soft-sky group-hover:bg-medical-blue group-hover:text-white text-medical-blue p-5 rounded-full mb-4 transition-colors">
                            <Upload size={40} />
                        </div>
                        <span className="text-2xl font-bold text-medical-blue">Tap to Upload</span>
                        <span className="text-lg text-text-secondary mt-1">Photos or PDFs</span>
                    </button>

                    <button onClick={() => setView('report')} className="w-full text-center text-medical-blue font-bold text-xl underline mt-4">
                        View Past Reports
                    </button>
                </div>
            </div>
        </div>
    );
}
