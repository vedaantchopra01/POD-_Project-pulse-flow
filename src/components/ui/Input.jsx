'use client';
import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

export default function Input({
    label,
    id,
    type = 'text',
    placeholder,
    value,
    onChange,
    onVoiceInput,
    className = '',
    ...props
}) {
    const [isListening, setIsListening] = useState(false);

    const startListening = () => {
        const SpeechRecognition = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
        if (!SpeechRecognition) {
            alert("Voice input is not supported in this browser. Please use Chrome.");
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-IN';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (onChange) {
                onChange({ target: { value: transcript } });
            }
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognition.start();
    };

    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && <label htmlFor={id} className="text-xl font-bold text-text-primary pl-2">{label}</label>}
            <div className="relative flex items-center">
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className="w-full min-h-[60px] px-5 py-3 rounded-2xl border-2 border-soft-sky bg-white text-lg text-text-primary focus:border-medical-blue focus:ring-4 focus:ring-soft-sky outline-none transition-all placeholder:text-text-secondary font-medium"
                    {...props}
                />
                {onVoiceInput && (
                    <button
                        type="button"
                        onClick={startListening}
                        className={`absolute right-3 p-3 rounded-full transition-colors flex items-center justify-center min-h-[48px] min-w-[48px] ${isListening ? 'bg-danger text-white animate-pulse' : 'text-medical-blue hover:bg-soft-sky'}`}
                        aria-label="Voice Input"
                    >
                        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
                    </button>
                )}
            </div>
        </div>
    );
}
