"use client";

import { useState } from 'react';

interface ToolIconProps {
    src: string;
    alt: string;
    className?: string;
    initials: string;
}

export default function ToolIcon({ src, alt, className, initials }: ToolIconProps) {
    const [error, setError] = useState(false);

    if (error) {
        return (
            <span className="text-inherit font-bold select-none">
                {initials}
            </span>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setError(true)}
        />
    );
}
