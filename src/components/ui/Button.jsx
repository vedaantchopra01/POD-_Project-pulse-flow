import React from 'react';

export default function Button({
    label,
    icon: Icon,
    variant = 'primary', // primary, secondary, danger
    onClick,
    className = '',
    fullWidth = false,
    ...props
}) {
    const baseStyle = "flex items-center justify-center gap-3 min-h-[60px] min-w-[200px] px-6 rounded-full font-bold text-[20px] transition-colors focus:ring-4 outline-none";

    const variants = {
        primary: "bg-medical-blue text-white hover:bg-blue-700 focus:ring-blue-300 shadow-md",
        secondary: "bg-soft-sky text-medical-blue hover:bg-blue-100 focus:ring-blue-200",
        danger: "bg-danger text-white hover:bg-red-600 focus:ring-red-300 shadow-md",
    };

    return (
        <button
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
        >
            {Icon && <Icon size={28} />}
            <span>{label}</span>
        </button>
    );
}
