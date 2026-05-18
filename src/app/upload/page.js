'use client';
import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Camera, Image as ImageIcon, FileText, FileCheck2, Loader2, Pill, Clock, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { SAMPLE_PRESCRIPTIONS } from '@/lib/medicines';

export default function UploadPrescription() {
    const router = useRouter();
    const [status, setStatus] = useState('idle');
    const [fileUrl, setFileUrl] = useState(null);
    const [extractedMedicines, setExtractedMedicines] = useState([]);
    const [readerError, setReaderError] = useState('');
    const [ocrText, setOcrText] = useState('');
    const fileInputRef = useRef(null);

    const resizeImageForOcr = (file) => {
        if (!file.type.startsWith('image/')) return Promise.resolve(file);

        return new Promise((resolve, reject) => {
            const image = new Image();
            const url = URL.createObjectURL(file);

            image.onload = () => {
                URL.revokeObjectURL(url);
                const maxSide = 1400;
                const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
                const width = Math.round(image.width * scale);
                const height = Math.round(image.height * scale);
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext('2d');
                context.fillStyle = '#ffffff';
                context.fillRect(0, 0, width, height);
                context.drawImage(image, 0, 0, width, height);
                canvas.toBlob((blob) => {
                    if (!blob) {
                        reject(new Error('Could not prepare image for reading.'));
                        return;
                    }

                    resolve(new File([blob], 'prescription-ocr.jpg', { type: 'image/jpeg' }));
                }, 'image/jpeg', 0.82);
            };

            image.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Could not load image.'));
            };

            image.src = url;
        });
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileUrl(URL.createObjectURL(file));
            setExtractedMedicines([]);
            setReaderError('');
            setOcrText('');
            setStatus('uploading');

            const formData = new FormData();
            const ocrFile = await resizeImageForOcr(file);
            formData.append('prescription', ocrFile);

            try {
                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 25000);
                const response = await fetch('/api/prescription', {
                    method: 'POST',
                    body: formData,
                    signal: controller.signal,
                });
                clearTimeout(timeout);
                const data = await response.json();

                if (!response.ok || !data.success) {
                    setReaderError(data.error || 'Could not read this prescription.');
                    setStatus('extracted');
                    return;
                }

                setExtractedMedicines(data.medicines || []);
                setOcrText(data.text || '');
                if (!data.medicines?.length) {
                    setReaderError('No known medicines were found in this image. Try a clearer photo or use a sample prescription.');
                }
                setStatus('extracted');
            } catch (error) {
                setReaderError('Reading took too long. Please upload a clearer, closer photo or use a sample prescription.');
                setStatus('extracted');
            }
        }
    };

    const openFileDialog = () => {
        fileInputRef.current?.click();
    };

    const saveExtracted = () => {
        if (!extractedMedicines.length) return;

        if (typeof window !== 'undefined') {
            localStorage.setItem('pulseflow_medicines', JSON.stringify(extractedMedicines));
            localStorage.setItem('pulseflow_prescription_name', 'Uploaded prescription');
            localStorage.removeItem('pulseflow_taken_today');
        }
        router.push('/dashboard');
    }

    const loadSamplePrescription = (sample) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('pulseflow_medicines', JSON.stringify(sample.medicines));
            localStorage.setItem('pulseflow_prescription_name', sample.title);
            localStorage.removeItem('pulseflow_taken_today');
        }
        router.push('/dashboard');
    };

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg pb-28">
            <header className="p-6 pt-10 sticky top-0 bg-neutral-bg/90 backdrop-blur-md z-10 max-w-4xl mx-auto w-full">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-medical-blue font-bold text-xl active:scale-95 transition-transform">
                    <ArrowLeft size={28} /> Back
                </button>
            </header>

            <div className="flex-1 px-6 py-4 w-full max-w-4xl mx-auto flex flex-col items-center">

                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,application/pdf" className="hidden" />

                {status === 'idle' && (
                    <div className="w-full flex flex-col gap-8 mt-4 animate-in slide-in-from-bottom-4 duration-300">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-medical-blue leading-tight mb-3">Add New Medicines</h1>
                            <p className="text-base md:text-lg text-text-secondary font-medium max-w-2xl">
                                Take a photo of your doctor&apos;s prescription or upload a document. Our AI will extract your medicine schedule automatically.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Card onClick={openFileDialog} className="flex items-center gap-4 !p-4 border-2 border-medical-blue/20 hover:border-medical-blue bg-soft-sky">
                                <div className="bg-medical-blue text-white p-3 rounded-2xl"><Camera size={30} /></div>
                                <div className="text-left w-full"><h2 className="text-xl font-bold text-medical-blue">Camera</h2><p className="text-sm text-text-secondary mt-1">Take photo</p></div>
                            </Card>

                            <Card onClick={openFileDialog} className="flex items-center gap-4 !p-4 border-2 border-soft-sky hover:border-medical-blue">
                                <div className="bg-neutral-100 text-text-secondary p-3 rounded-2xl"><ImageIcon size={30} /></div>
                                <div className="text-left w-full"><h2 className="text-xl font-bold text-text-primary">Gallery</h2><p className="text-sm text-text-secondary mt-1">Choose photo</p></div>
                            </Card>

                            <Card onClick={openFileDialog} className="flex items-center gap-4 !p-4 border-2 border-soft-sky hover:border-medical-blue">
                                <div className="bg-neutral-100 text-text-secondary p-3 rounded-2xl"><FileText size={30} /></div>
                                <div className="text-left w-full"><h2 className="text-xl font-bold text-text-primary">PDF File</h2><p className="text-sm text-text-secondary mt-1">Upload file</p></div>
                            </Card>
                        </div>

                        <section className="bg-white rounded-3xl border-2 border-soft-sky p-5 shadow-sm">
                            <h2 className="text-2xl font-black text-text-primary">Try 5 sample prescriptions</h2>
                            <p className="text-sm md:text-base text-text-secondary font-bold mt-1">Tap any sample to load real medicine names into the website.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                                {SAMPLE_PRESCRIPTIONS.map((sample, index) => (
                                    <button
                                        key={sample.id}
                                        onClick={() => loadSamplePrescription(sample)}
                                        className="bg-neutral-bg border-2 border-soft-sky hover:border-medical-blue rounded-2xl p-4 text-left active:scale-[0.98]"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-medical-blue text-white flex items-center justify-center font-black">{index + 1}</div>
                                            <div>
                                                <h3 className="text-lg font-black text-text-primary">{sample.title}</h3>
                                                <p className="text-sm font-bold text-text-secondary">{sample.doctor}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-bold text-medical-blue mt-3">
                                            {sample.medicines.map((medicine) => medicine.name).join(', ')}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {status === 'uploading' && (
                    <div className="w-full h-full flex-1 flex flex-col items-center justify-center text-center animate-pulse mt-20">
                        {fileUrl && (<img src={fileUrl} alt="Preview" className="w-32 h-32 object-cover rounded-2xl shadow-md mb-8 opacity-50" />)}
                        <Loader2 size={80} className="text-medical-blue animate-spin mb-8" />
                        <h2 className="text-2xl md:text-3xl font-extrabold text-medical-blue mb-4">Reading prescription text</h2>
                        <p className="text-base md:text-lg text-text-secondary font-medium">We compress the image first so this should finish in seconds.</p>
                    </div>
                )}

                {status === 'extracted' && (
                    <div className="w-full flex flex-col md:flex-row gap-12 mt-4 animate-in slide-in-from-bottom-8 duration-500">
                        <div className="md:w-1/3 flex flex-col items-center justify-start text-center mb-4 border-b md:border-b-0 md:border-r border-soft-sky pb-8 md:pb-0 md:pr-8">
                            {fileUrl && (<img src={fileUrl} alt="Uploaded Doc" className="w-full max-w-[200px] h-48 object-cover rounded-2xl shadow-md mb-6" />)}
                            <div className="bg-success pb-2 text-white p-4 rounded-full mb-4"><FileCheck2 size={48} /></div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-success">Prescription Read</h2>
                            <p className="text-base text-text-secondary font-medium mt-2">Please verify the medicines found in your upload.</p>
                        </div>

                        <div className="md:w-2/3 flex flex-col gap-4">
                            {readerError && (
                                <div className="bg-red-50 border-2 border-danger/20 p-4 rounded-2xl flex gap-3">
                                    <AlertCircle className="text-danger shrink-0" size={28} />
                                    <div>
                                        <h3 className="text-lg font-black text-danger">Could not extract medicines correctly</h3>
                                        <p className="text-sm font-bold text-text-secondary mt-1">{readerError}</p>
                                    </div>
                                </div>
                            )}

                            {extractedMedicines.map((medicine) => (
                                <div key={medicine.id} className="bg-white border-2 border-soft-sky p-5 rounded-2xl shadow-sm relative">
                                    <div className="absolute top-4 right-4 bg-soft-sky text-medical-blue px-3 py-1 rounded-full text-sm font-bold">Found</div>
                                    <h3 className="text-xl md:text-2xl font-bold text-text-primary mb-3">{medicine.name}</h3>
                                    <div className="flex items-center gap-3 text-base font-bold text-text-secondary mb-2"><Pill size={22} className="text-medical-blue" />{medicine.detail}</div>
                                    <div className="flex items-center gap-3 text-base font-bold text-text-secondary"><Clock size={22} className="text-success" />{medicine.time}</div>
                                </div>
                            ))}

                            {!!ocrText && (
                                <details className="bg-neutral-bg border border-soft-sky rounded-2xl p-4">
                                    <summary className="font-black text-medical-blue cursor-pointer">Show text read from image</summary>
                                    <pre className="text-xs whitespace-pre-wrap text-text-secondary mt-3">{ocrText}</pre>
                                </details>
                            )}

                            <button className="text-medical-blue font-bold text-xl py-4 border-2 border-medical-blue border-dashed rounded-xl mt-2 w-full active:bg-soft-sky">
                                + Add medicine manually
                            </button>

                            <div className="mt-8">
                                <Button label={extractedMedicines.length ? 'Confirm & Save Found Medicines' : 'Upload Clearer Prescription'} fullWidth onClick={extractedMedicines.length ? saveExtracted : () => setStatus('idle')} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
