'use client';

import { LogOut } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import styles from '@/app/dashboard/dashboard.module.css';

export default function SignOutButton() {
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        window.location.href = '/login';
    };

    return (
        <button
            onClick={handleSignOut}
            className={styles.dangerButton}
        >
            <LogOut size={18} /> Sign Out
        </button>
    );
}
