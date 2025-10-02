import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function middleware(req: NextRequest) {
  // Get the token using next-auth/jwt which works in Edge Runtime
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isLoggedIn = !!token;
  const isPublicPath = req.nextUrl.pathname.startsWith('/auth');
  
  // Define additional public paths
  const isAlwaysPublic = 
    req.nextUrl.pathname === '/' || 
    req.nextUrl.pathname.startsWith('/docs') ||
    req.nextUrl.pathname.startsWith('/products') ||
    req.nextUrl.pathname.startsWith('/logo') ||
    req.nextUrl.pathname.startsWith('/api');

  // If user is logged in and tries to access auth paths
  // redirect them to home page
  if (isLoggedIn && isPublicPath) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  // If user is not logged in and tries to access protected paths
  // redirect them to login page
  if (!isLoggedIn && !isPublicPath && !isAlwaysPublic) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  // Allow all other cases
  return NextResponse.next();
}

// Configure Middleware Matcher
export const config = {
  // Match all paths except api routes, static files, and other assets
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};