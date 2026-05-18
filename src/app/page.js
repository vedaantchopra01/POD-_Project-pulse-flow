'use client';
import React from 'react';
import { HeartPulse, PhoneCall, Pill, ShieldCheck, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function WelcomePage() {
  const router = useRouter();
  const { t } = useTheme();

  return (
    <div className="min-h-screen bg-neutral-bg p-4 md:p-8 flex flex-col">
      <main className="w-full max-w-6xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 items-center">
        <section className="bg-white border-4 border-medical-blue/20 rounded-[2rem] p-6 md:p-10 shadow-sm">
          <div className="w-28 h-28 md:w-36 md:h-36 bg-medical-blue rounded-[2rem] flex items-center justify-center mb-6 shadow-md">
            <HeartPulse className="text-white w-20 h-20 md:w-24 md:h-24" strokeWidth={3} />
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-text-primary leading-tight">
            PulseFlow
          </h1>
          <p className="text-lg md:text-2xl leading-snug text-text-secondary font-bold mt-4">
            {t('takeMedicine')}. {t('liveReminder')}. Simple tracking.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <button onClick={() => router.push('/dashboard')} className="min-h-[112px] bg-success text-white rounded-[2rem] px-6 flex items-center gap-5 text-left active:scale-[0.98] shadow-md">
            <Pill size={56} strokeWidth={3} />
            <span className="text-2xl md:text-3xl font-black leading-tight">{t('healthHome')}</span>
          </button>

          <Button
            label={t('basicInfo')}
            icon={UserPlus}
            fullWidth
            className="!min-h-[92px] !rounded-[2rem] !text-2xl md:!text-3xl"
            onClick={() => router.push('/onboarding')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={() => router.push('/emergency')} className="min-h-[110px] bg-danger text-white rounded-[2rem] px-5 flex items-center gap-4 text-left active:scale-[0.98] shadow-md">
              <PhoneCall size={50} strokeWidth={3} />
              <span className="text-xl font-black leading-tight">{t('emergencyHelp')}</span>
            </button>
            <button onClick={() => router.push('/nominee')} className="min-h-[110px] bg-white border-4 border-soft-sky text-text-primary rounded-[2rem] px-5 flex items-center gap-4 text-left active:scale-[0.98] shadow-sm">
              <ShieldCheck size={50} strokeWidth={3} className="text-medical-blue" />
              <span className="text-xl font-black leading-tight">{t('family')}</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="w-full max-w-6xl mx-auto mt-4">
        <div className="bg-soft-sky p-5 rounded-[1.75rem] border-4 border-medical-blue/20 text-center">
          <p className="text-xl md:text-2xl text-text-primary font-black">
            Need help? Call <a href="tel:18001234567" className="text-medical-blue underline">1800-XXX-XXXX</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
