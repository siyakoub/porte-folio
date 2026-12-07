import React from "react";

interface LogoProps {
    size?: number;
}

/** Monogramme « MS » : M en trait continu, S anguleux en accent doré. */
const Logo: React.FC<LogoProps> = ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="11" fill="var(--ink)" />
        <polyline
            points="10,34 10,14 18,25 26,14 26,34"
            stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"
        />
        <polyline
            points="38,14 31,14 31,24 38,24 38,34 31,34"
            stroke="var(--accent)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"
        />
    </svg>
);

export default Logo;
