'use client';

import { useState } from 'react';
import { AlertCircle, Zap, ZapOff } from 'lucide-react';
import { toggleStockStatus } from '@/app/dashboard/pricing/stock-actions';
import styles from '@/app/dashboard/dashboard.module.css';

interface StockOutToggleProps {
    stationId: number;
    isOutOfStock: boolean;
}

export default function StockOutToggle({ stationId, isOutOfStock: initialStatus }: StockOutToggleProps) {
    const [isOutOfStock, setIsOutOfStock] = useState(initialStatus);
    const [isLoading, setIsLoading] = useState(false);

    // Logic reversal: 
    // isOutOfStock (db) = true  => Switch OFF (Left/Red)
    // isOutOfStock (db) = false => Switch ON  (Right/Green)
    const isFuelAvailable = !isOutOfStock;

    async function handleToggle() {
        if (isFuelAvailable) {
            // Manager is switching to "NO FUEL"
            const confirmed = window.confirm(
                "Are you sure there is NO FUEL? \n\nThis will mark your station as 'OUT OF STOCK' and hide it from drivers on the app."
            );
            if (!confirmed) return;
        }

        setIsLoading(true);
        try {
            const nextIsOutOfStock = !isOutOfStock;
            await toggleStockStatus(stationId, nextIsOutOfStock);
            setIsOutOfStock(nextIsOutOfStock);
        } catch (error) {
            console.error('Failed to toggle stock status:', error);
            alert('Failed to update stock status.');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={styles.statCard} style={{
            border: !isFuelAvailable ? '2px solid #ef4444' : '1px solid var(--border)',
            background: !isFuelAvailable ? 'rgba(239, 68, 68, 0.05)' : 'var(--card-bg)',
            transition: 'all 0.3s ease'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className={styles.statIcon} style={{
                        background: isFuelAvailable ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: isFuelAvailable ? '#22c55e' : '#ef4444'
                    }}>
                        {isFuelAvailable ? <Zap size={20} /> : <ZapOff size={20} />}
                    </div>
                    <div>
                        <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Fuel Availability</h3>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                            {isFuelAvailable ? 'Station is ACTIVE' : 'OUT OF STOCK'}
                        </p>
                    </div>
                </div>
                <div className={styles.toggleWrapper} onClick={handleToggle} style={{
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.6 : 1
                }}>
                    <div className={styles.toggle} style={{
                        background: isFuelAvailable ? '#22c55e' : 'var(--border)'
                    }}>
                        <div className={styles.toggleThumb} style={{
                            transform: isFuelAvailable ? 'translateX(20px)' : 'translateX(0)'
                        }} />
                    </div>
                </div>
            </div>

            {!isFuelAvailable && (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderRadius: '8px',
                    color: '#ef4444',
                    fontSize: '0.8rem',
                    fontWeight: 600
                }}>
                    <AlertCircle size={14} /> Warning: Hidden from Drivers
                </div>
            )}
        </div>
    );
}
