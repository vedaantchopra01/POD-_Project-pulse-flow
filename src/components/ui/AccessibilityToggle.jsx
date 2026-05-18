'use client';

import React, { useState } from 'react';
import { Contrast, Languages, Moon, Settings, Sparkles, Sun, Type, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';
import { getLanguageMeta, LANGUAGES } from '@/lib/i18n';

export default function AccessibilityToggle() {
    const { appTheme, changeTheme, magnification, changeMagnification, language, changeLanguage } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [isReading, setIsReading] = useState(false);

    const themeOptions = [
        { id: 'normal', label: 'Normal', icon: Sun },
        { id: 'senior', label: 'Senior', icon: Sparkles },
        { id: 'dark', label: 'Dark', icon: Moon },
        { id: 'high-contrast', label: 'High contrast', icon: Contrast },
    ];

    const toggleReader = () => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

        if (isReading) {
            window.speechSynthesis.cancel();
            setIsReading(false);
            return;
        }

        const readableText = document.body.innerText
            .replace(/\s+/g, ' ')
            .slice(0, 4500);
        const utterance = new SpeechSynthesisUtterance(readableText);
        utterance.lang = getLanguageMeta(language).speech;
        utterance.rate = 0.82;
        utterance.pitch = 1;
        utterance.onend = () => setIsReading(false);
        utterance.onerror = () => setIsReading(false);
        setIsReading(true);
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="fixed bottom-24 md:bottom-8 right-6 z-[100] flex flex-col items-end gap-3">
            {isOpen && (
                <div className="bg-white rounded-2xl shadow-xl p-4 border border-neutral-200 w-72 md:w-80 max-h-[calc(100vh-8rem)] overflow-y-auto">
                    <h3 className="font-bold text-lg mb-4 text-text-primary">Display & Accessibility</h3>

                    <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                            <span className="font-medium text-sm text-text-secondary">Mode</span>
                            <div className="grid grid-cols-2 gap-2">
                                {themeOptions.map((option) => {
                                    const Icon = option.icon;
                                    return (
                                        <button
                                            key={option.id}
                                            onClick={() => changeTheme(option.id)}
                                            className={`min-h-11 py-2 px-3 rounded-xl border-2 text-sm font-bold flex items-center gap-1 justify-center ${appTheme === option.id ? 'border-medical-blue bg-soft-sky text-medical-blue' : 'border-neutral-200 bg-white text-text-primary'}`}
                                        >
                                            <Icon size={16} /> {option.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="h-px w-full bg-neutral-200"></div>

                        <div className="flex flex-col gap-3 pt-1">
                            <div className="flex items-center justify-between gap-3 text-text-primary">
                                <div className="flex items-center gap-2">
                                    <Type size={20} className="text-medical-blue" />
                                    <span className="font-medium text-base">Magnify text</span>
                                </div>
                                <span className="text-base font-black text-medical-blue">{magnification}%</span>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="100"
                                step="10"
                                value={magnification}
                                onChange={(event) => changeMagnification(event.target.value)}
                                className="w-full accent-medical-blue"
                                aria-label="Magnify website text"
                            />
                            <div className="grid grid-cols-4 gap-2">
                                {[10, 30, 60, 100].map((value) => (
                                    <button
                                        key={value}
                                        onClick={() => changeMagnification(value)}
                                        className={`min-h-10 rounded-xl border text-sm font-black ${magnification === value ? 'bg-medical-blue text-white border-medical-blue' : 'bg-white text-text-primary border-neutral-200'}`}
                                    >
                                        {value}%
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="h-px w-full bg-neutral-200"></div>

                        <button
                            onClick={toggleReader}
                            className={`w-full min-h-12 rounded-xl border-2 px-3 flex items-center justify-center gap-2 text-base font-black ${isReading ? 'bg-danger text-white border-danger' : 'bg-soft-sky text-medical-blue border-medical-blue/20'}`}
                        >
                            {isReading ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            {isReading ? 'Stop voice reader' : 'Read page aloud'}
                        </button>

                        <div className="h-px w-full bg-neutral-200"></div>

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-text-primary">
                                <Languages size={20} className="text-medical-blue" />
                                <span className="font-medium text-base">Website language</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {LANGUAGES.map((item) => (
                                    <button
                                        key={item.code}
                                        onClick={() => changeLanguage(item.code)}
                                        className={`min-h-10 rounded-xl border text-sm font-black ${language === item.code ? 'bg-medical-blue text-white border-medical-blue' : 'bg-white text-text-primary border-neutral-200'}`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="sr-only" aria-live="polite">
                            Magnification is {magnification} percent. Current language is {getLanguageMeta(language).label}.
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-medical-blue text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-medical-blue/30"
                aria-label="Accessibility Settings"
                title="Accessibility Settings"
            >
                <Settings size={28} className={isOpen ? 'animate-spin-slow' : ''} />
            </button>
        </div>
    );
}
