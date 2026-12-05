import React, { useEffect, useState } from 'react';

const COLORS = { light: '#faf9f6', dark: '#17181b' }; // must match --bg in index.css

const Moon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
);

const Sun = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
);

/** Light by default; the visitor can switch to night mode, and the choice is remembered. */
const ThemeToggle = () => {
    const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

    useEffect(() => {
        const root = document.documentElement;
        if (dark) root.dataset.theme = 'dark';
        else delete root.dataset.theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? COLORS.dark : COLORS.light);
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
    }, [dark]);

    const label = dark ? 'Switch to light mode' : 'Switch to night mode';
    return (
        <button type="button" className="theme-toggle" onClick={() => setDark(d => !d)} aria-label={label} title={label}>
            {dark ? <Sun /> : <Moon />}
        </button>
    );
};

export default ThemeToggle;
