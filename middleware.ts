import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  // For demo purposes, allow all dashboard access without authentication
  // In production, you would implement proper authentication here
  
  const pathname = req.nextUrl.pathname;
  
  // Redirect generic /dashboard to candidate dashboard for demo
  if (pathname === '/dashboard') {
    return NextResponse.redirect(new URL('/dashboard/candidate', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};