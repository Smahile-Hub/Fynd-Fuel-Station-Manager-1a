import { headers } from 'next/headers';

/**
 * Gets the base site URL dynamically based on environment or request headers.
 * Safe to use in Server Components and Server Actions.
 */
export async function getSiteUrl() {
    // 1. Check environment variable first (standard approach)
    // If it's localhost but we are actually on a different domain, move to dynamic detection
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL;

    try {
        const headerList = await headers();
        const host = headerList.get('host');
        const protocol = headerList.get('x-forwarded-proto') || 'https';

        if (host) {
            const dynamicUrl = `${protocol}://${host}`;

            // If we're on localhost but env says something else, or vice versa, 
            // the dynamic host is usually more reliable for redirects.
            return dynamicUrl;
        }
    } catch (e) {
        // Fallback to env variable if headers() is called outside of request context
        console.warn('getSiteUrl: Could not access headers, falling back to NEXT_PUBLIC_SITE_URL');
    }

    return envUrl || 'http://localhost:3000';
}
