'use client';

import { useState } from 'react';
import { updateNotificationPreferences } from '@/app/dashboard/settings/actions';
import styles from '@/app/dashboard/dashboard.module.css';

interface NotificationSettingsProps {
    initialPreferences: {
        low_stock_alerts: boolean;
        competitor_price_changes: boolean;
        weekly_analytics: boolean;
    };
}

export default function NotificationSettings({ initialPreferences }: NotificationSettingsProps) {
    const [prefs, setPrefs] = useState(initialPreferences);
    const [isUpdating, setIsUpdating] = useState(false);

    const togglePreference = async (key: keyof typeof initialPreferences) => {
        const newPrefs = { ...prefs, [key]: !prefs[key] };
        setPrefs(newPrefs);
        setIsUpdating(true);

        try {
            const result = await updateNotificationPreferences(newPrefs);
            if (result.error) {
                // Rollback on error
                setPrefs(prefs);
                alert(result.error);
            }
        } catch (error) {
            setPrefs(prefs);
            alert('An unexpected error occurred.');
        } finally {
            setIsUpdating(false);
        }
    };

    const items = [
        { key: 'low_stock_alerts' as const, label: 'Low Stock Alerts', description: 'Get alerts when fuel levels fall below threshold.' },
        { key: 'competitor_price_changes' as const, label: 'Competitor Changes', description: 'Notifications when nearby stations update prices.' },
        { key: 'weekly_analytics' as const, label: 'Weekly Reports', description: 'A detailed summary of your station performance.' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', opacity: isUpdating ? 0.7 : 1, transition: 'opacity 0.2s' }}>
            {items.map((item, i) => {
                const isActive = prefs[item.key];
                return (
                    <div key={item.key} className={styles.infoRow} style={{ borderBottom: i < items.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none', padding: '16px 0' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem' }}>{item.label}</span>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.description}</p>
                        </div>

                        <div className={styles.toggleWrapper} onClick={() => !isUpdating && togglePreference(item.key)}>
                            <div className={`${styles.toggle} ${isActive ? styles.toggleActive : ''} ${isUpdating ? 'cursor-not-allowed' : ''}`}>
                                <div
                                    className={styles.toggleThumb}
                                    style={{
                                        transform: isActive ? 'translateX(20px)' : 'translateX(0)'
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
