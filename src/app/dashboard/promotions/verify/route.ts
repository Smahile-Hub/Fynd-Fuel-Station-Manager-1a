import { NextRequest, NextResponse } from 'next/server';
import { verifyPaystackTransaction } from '../actions';
import { getSiteUrl } from '@/utils/url';

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const siteUrl = await getSiteUrl();
    const reference = searchParams.get('reference');

    if (!reference) {
        return NextResponse.redirect(`${siteUrl}/dashboard/promotions?status=error&message=No reference found`);
    }

    try {
        const result = await verifyPaystackTransaction(reference);
        if (result.success) {
            return NextResponse.redirect(`${siteUrl}/dashboard/promotions?status=success`);
        } else {
            return NextResponse.redirect(`${siteUrl}/dashboard/promotions?status=failed&message=${result.message}`);
        }
    } catch (error: any) {
        console.error('Verification error:', error);
        return NextResponse.redirect(`${siteUrl}/dashboard/promotions?status=error&message=${error.message}`);
    }
}
