import React from 'react';

export default function Card({ children, className = '', onClick }) {
    const Component = onClick ? 'button' : 'div';
    return (
        <Component
            onClick={onClick}
            className={`bg-white rounded-3xl p-6 shadow-sm ${onClick ? 'active:scale-[0.98] transition-transform text-left outline-none focus:ring-4 focus:ring-soft-sky w-full' : ''} ${className}`}
            style={{ boxShadow: '0 2px 12px rgba(26,115,232,0.08)' }}
        >
            {children}
        </Component>
    );
}
