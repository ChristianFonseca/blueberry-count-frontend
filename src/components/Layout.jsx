import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

export const Layout = ({ children }) => {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="layout">
            <header>
                <a href="/" className="logo">LIIDIA</a>
                <button
                    onClick={toggleTheme}
                    className="theme-switch"
                    aria-label="Toggle theme"
                    style={{ position: 'relative', overflow: 'hidden' }}
                >
                    <div className={`switch-track ${theme}`}>
                        <Sun size={14} className="icon-sun" />
                        <Moon size={14} className="icon-moon" />
                        <div className="switch-thumb">
                            {theme === 'light' ? <Sun size={12} strokeWidth={3} /> : <Moon size={12} strokeWidth={3} />}
                        </div>
                    </div>
                </button>
            </header>
            <main className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, var(--text-color), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        CONTEO DE ARÁNDANOS CON YOLO
                    </h1>
                    <p style={{ color: 'var(--text-sub)', fontSize: '1rem', opacity: 0.8, letterSpacing: '0.05em' }}>
                        (versión sin medición por profundidad)
                    </p>
                </div>
                {children}
            </main>
        </div>
    );
};
