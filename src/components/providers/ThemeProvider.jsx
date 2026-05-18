'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translate } from '@/lib/i18n';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [appTheme, setAppTheme] = useState('normal');
    const [magnification, setMagnification] = useState(10);
    const [language, setLanguage] = useState('en');

    useEffect(() => {
        const timer = setTimeout(() => {
            const savedTheme = localStorage.getItem('accessibility_appTheme') || 'normal';
            const savedMagnification = Number(localStorage.getItem('accessibility_magnification') || 10);
            const savedLegacyFont = localStorage.getItem('accessibility_largeFont') === 'true';
            const savedLanguage = localStorage.getItem('pulseflow_language') || 'en';

            setAppTheme(savedTheme === 'light' ? 'normal' : savedTheme);
            setMagnification(savedLegacyFont ? Math.max(savedMagnification, 30) : savedMagnification);
            setLanguage(savedLanguage);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const html = document.documentElement;

        html.classList.remove('theme-high-contrast', 'theme-dark', 'theme-neon', 'theme-senior');
        if (appTheme !== 'normal') {
            html.classList.add(`theme-${appTheme}`);
        }

        html.style.fontSize = `${100 + magnification}%`;
        html.lang = language;
    }, [appTheme, magnification, language]);

    const changeTheme = (newTheme) => {
        setAppTheme(newTheme);
        localStorage.setItem('accessibility_appTheme', newTheme);
    };

    const changeMagnification = (newValue) => {
        const safeValue = Math.min(100, Math.max(10, Number(newValue)));
        setMagnification(safeValue);
        localStorage.setItem('accessibility_magnification', String(safeValue));
        localStorage.removeItem('accessibility_largeFont');
    };

    const changeLanguage = (newLanguage) => {
        setLanguage(newLanguage);
        localStorage.setItem('pulseflow_language', newLanguage);
    };

    const t = (key) => {
        return translate(language, key);
    };

    return (
        <ThemeContext.Provider value={{ appTheme, changeTheme, magnification, changeMagnification, language, changeLanguage, t }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
