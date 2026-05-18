'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, ArrowLeft, ArrowRight, Bone, Brain, Check, CircleGauge, Droplet, HeartPulse, ShieldPlus, Wind } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useTheme } from '@/components/providers/ThemeProvider';
import { LANGUAGE_LABEL_TO_CODE } from '@/lib/i18n';
import { DEFAULT_MEDICINES } from '@/lib/medicines';

const TOTAL_STEPS = 3;

const CONDITIONS = [
    { label: 'Diabetes', icon: Droplet, color: 'text-medical-blue', bg: 'bg-soft-sky' },
    { label: 'High BP', icon: CircleGauge, color: 'text-danger', bg: 'bg-red-50' },
    { label: 'Heart Disease', icon: HeartPulse, color: 'text-danger', bg: 'bg-red-50' },
    { label: 'Thyroid', icon: Activity, color: 'text-healing-teal', bg: 'bg-cyan-50' },
    { label: 'Asthma', icon: Wind, color: 'text-medical-blue', bg: 'bg-soft-sky' },
    { label: 'Kidney / Liver', icon: ShieldPlus, color: 'text-success', bg: 'bg-green-50' },
    { label: 'Joint Pain', icon: Bone, color: 'text-warning', bg: 'bg-yellow-50' },
    { label: 'Mental Health', icon: Brain, color: 'text-medical-blue', bg: 'bg-soft-sky' },
];

const REGIONAL_LANGUAGES = [
    'Marathi', 'Gujarati', 'Tamil', 'Telugu', 'Kannada', 'Bengali', 'Punjabi', 'Malayalam', 'Odia'
];

export default function OnboardingWizard() {
    const router = useRouter();
    const { changeLanguage, t } = useTheme();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        age: '',
        gender: '',
        phone: '',
        emergencyName: '',
        emergencyPhone: '',
        conditions: [],
        otherCondition: '',
        language: 'English',
        regionalLanguage: ''
    });

    const nextStep = () => {
        if (step < TOTAL_STEPS) setStep(step + 1);
        else {
            const selectedLanguage = formData.language === 'Regional Language'
                ? LANGUAGE_LABEL_TO_CODE[formData.regionalLanguage] || 'en'
                : LANGUAGE_LABEL_TO_CODE[formData.language] || 'en';
            if (typeof window !== 'undefined') {
                localStorage.setItem('pulseflow_user', JSON.stringify({
                    firstName: formData.fullName.split(' ')[0] || 'Ramesh',
                    phone: formData.phone,
                    emergencyPhone: formData.emergencyPhone,
                    language: selectedLanguage
                }));

                localStorage.setItem('pulseflow_medicines', JSON.stringify(DEFAULT_MEDICINES));
                localStorage.setItem('pulseflow_language', selectedLanguage);
                changeLanguage(selectedLanguage);
            }

            router.push('/dashboard');
        }
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
        else router.push('/');
    };

    const updateForm = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleCondition = (condition) => {
        setFormData(prev => {
            const current = prev.conditions;
            if (current.includes(condition)) {
                return { ...prev, conditions: current.filter(c => c !== condition) };
            }
            return { ...prev, conditions: [...current, condition] };
        });
    };

    return (
        <div className="flex flex-col min-h-screen bg-neutral-bg">
            <div className="flex items-center justify-between p-6 bg-white shadow-sm sticky top-0 z-10 w-full">
                <button onClick={prevStep} className="flex items-center gap-2 text-medical-blue font-bold text-xl active:scale-95 transition-transform">
                    <ArrowLeft size={28} /> Back
                </button>
                <span className="text-xl font-bold text-text-secondary">Step {step} of {TOTAL_STEPS}</span>
            </div>

            <div className="w-full bg-soft-sky h-3">
                <div className="bg-medical-blue h-full transition-all duration-300 ease-out" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
            </div>

            <div className="flex-1 flex flex-col p-6 w-full max-w-3xl mx-auto pt-10">
                {step === 1 && (
                    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-medical-blue">{t('basicInfo')}</h2>
                        <Input label={t('fullName')} placeholder="E.g. Ramesh Sharma" value={formData.fullName} onChange={(e) => updateForm('fullName', e.target.value)} onVoiceInput={() => { }} />
                        <Input label={t('ageYears')} type="number" placeholder="E.g. 68" value={formData.age} onChange={(e) => updateForm('age', e.target.value)} onVoiceInput={() => { }} />
                        
                        <div>
                            <h3 className="text-xl font-bold text-text-primary mb-3">{t('gender')}</h3>
                            <div className="grid grid-cols-3 gap-3">
                                {['Male', 'Female', 'Other'].map(gender => (
                                    <button key={gender} onClick={() => updateForm('gender', gender)} className={`py-4 px-2 rounded-2xl text-lg font-bold border-4 text-center transition-all ${formData.gender === gender ? 'border-medical-blue bg-soft-sky text-medical-blue' : 'border-transparent bg-white text-text-primary shadow-sm'}`}>
                                        {t(gender.toLowerCase())}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-medical-blue">{t('contactDetails')}</h2>
                        
                        <div>
                            <h3 className="text-xl font-bold text-text-primary mb-1">{t('whatsappNumber')}</h3>
                            <p className="text-md text-text-secondary mb-3">{t('remindersHere')}</p>
                            <Input label="Phone Number" type="tel" placeholder="E.g. 9876543210" value={formData.phone} onChange={(e) => updateForm('phone', e.target.value)} onVoiceInput={() => { }} />
                        </div>

                        <div className="mt-4">
                            <h3 className="text-xl font-bold text-text-primary mb-1">{t('emergencyNominee')}</h3>
                            <p className="text-md text-text-secondary mb-3">{t('emergencyNomineeHelp')}</p>
                            <div className="flex flex-col gap-4">
                                <Input label={t('nomineeName')} placeholder="E.g. Rahul Sharma" value={formData.emergencyName} onChange={(e) => updateForm('emergencyName', e.target.value)} onVoiceInput={() => { }} />
                                <Input label={t('nomineeWhatsapp')} type="tel" placeholder="E.g. 9876543210" value={formData.emergencyPhone} onChange={(e) => updateForm('emergencyPhone', e.target.value)} onVoiceInput={() => { }} />
                            </div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500 mb-20">
                        <div>
                            <h2 className="text-2xl font-extrabold text-medical-blue mb-2">{t('preferredLanguage')}</h2>
                            <select
                                value={formData.language}
                                onChange={(e) => {
                                    updateForm('language', e.target.value);
                                    if (e.target.value !== 'Regional Language') changeLanguage(LANGUAGE_LABEL_TO_CODE[e.target.value] || 'en');
                                }}
                                className="w-full min-h-[60px] px-5 py-3 rounded-2xl border-2 border-soft-sky bg-white text-xl focus:border-medical-blue focus:ring-4 focus:ring-soft-sky outline-none font-medium mb-4"
                            >
                                <option value="English">English</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Regional Language">Regional Language</option>
                            </select>

                            {formData.language === 'Regional Language' && (
                                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                                    <h3 className="text-lg font-bold text-text-primary mb-2">{t('selectRegionalLanguage')}</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {REGIONAL_LANGUAGES.map(lang => (
                                            <button 
                                                key={lang} 
                                                onClick={() => {
                                                    updateForm('regionalLanguage', lang);
                                                    changeLanguage(LANGUAGE_LABEL_TO_CODE[lang] || 'en');
                                                }}
                                                className={`py-3 px-4 rounded-xl text-lg font-bold border-2 transition-all ${formData.regionalLanguage === lang ? 'border-medical-blue bg-soft-sky text-medical-blue' : 'border-transparent bg-white text-text-secondary shadow-sm'}`}
                                            >
                                                {lang}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-medical-blue mt-4">{t('healthConditions')}</h2>
                            <p className="text-base md:text-lg text-text-secondary font-bold mb-4">{t('healthConditionsHelp')}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {CONDITIONS.map(condition => {
                                    const isSelected = formData.conditions.includes(condition.label);
                                    const Icon = condition.icon;
                                    return (
                                        <button key={condition.label} onClick={() => toggleCondition(condition.label)} className={`flex items-center gap-4 w-full p-4 rounded-3xl border-4 transition-all text-left ${isSelected ? 'border-medical-blue bg-soft-sky' : 'border-soft-sky bg-white shadow-sm'}`}>
                                            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 ${condition.bg} ${condition.color}`}>
                                                <Icon size={48} strokeWidth={3} />
                                            </div>
                                            <span className={`flex-1 text-xl font-black ${isSelected ? 'text-medical-blue' : 'text-text-primary'}`}>{condition.label}</span>
                                            <div className={`w-10 h-10 rounded-xl border-4 flex items-center justify-center transition-colors shrink-0 ${isSelected ? 'bg-medical-blue border-medical-blue text-white' : 'border-soft-sky bg-white'}`}>
                                                {isSelected && <Check size={24} strokeWidth={4} />}
                                            </div>
                                        </button>
                                    );
                                })}
                                <div className="md:col-span-2 mt-2">
                                    <Input label={t('otherConditions')} placeholder="Type here..." value={formData.otherCondition} onChange={(e) => updateForm('otherCondition', e.target.value)} onVoiceInput={() => { }} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-auto pt-10 sticky bottom-6 bg-transparent pb-safe z-10">
                    <Button label={step === TOTAL_STEPS ? t('completeSave') : t('nextStepButton')} icon={step === TOTAL_STEPS ? Check : ArrowRight} fullWidth onClick={nextStep} />
                </div>
            </div>
        </div>
    );
}
