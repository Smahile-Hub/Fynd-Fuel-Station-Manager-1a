'use client';

import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import styles from '@/app/dashboard/dashboard.module.css';

export default function AppearanceSettings() {
    const { theme, toggleTheme } = useTheme();

    return (
        <section className={styles.chartArea} style={{ marginTop: '24px' }}>
            <div className={styles.sectionHeader} style={{ marginBottom: '24px' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Sun size={20} color="var(--primary)" />
                    Appearance
                </h2>
                <p>Customize how FyndFuel looks on your device.</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {theme === 'dark' ? <Moon size={20} className="text-primary" /> : <Sun size={20} className="text-primary" />}
                    <span style={{ fontWeight: 500 }}>Dark Mode</span>
                </div>

                <div className={styles.toggleWrapper} onClick={toggleTheme}>
                    <div className={`${styles.toggle} ${theme === 'dark' ? styles.toggleActive : ''}`}>
                        <div
                            className={styles.toggleThumb}
                            style={{
                                transform: theme === 'dark' ? 'translateX(20px)' : 'translateX(0)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
