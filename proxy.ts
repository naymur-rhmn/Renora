import { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { jwtUtils } from "./utils/jwt";

const AUTH_ROUTES = ["/auth/login", "/auth/register"];

const PUBLIC_ROUTES = ["/", "/properties", "/auth/login", "/auth/register"];

const PROTECTED_ROUTES = ["/dashboard", "/payment", "/payments", "/profile"];

const DASHBOARD_ROLES = {
    "/dashboard/admin": "ADMIN",
    "/dashboard/tenant": "TENANT",
    "/dashboard/landlord": "LANDLORD",
};

const ROLE_DASHBOARD = {
    ADMIN: "/dashboard/admin",
    TENANT: "/dashboard/tenant",
    LANDLORD: "/dashboard/landlord",
};

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const accessToken = request.cookies.get("accessToken")?.value;

    let userRole: string | null = null;

    /**
     * Verify token if exists
     */
    if (accessToken) {
        const decoded = jwtUtils.verifyToken(
            accessToken,
            process.env.JWT_ACCESS_SECRET as string,
        );

        if (!decoded.success) {
            const response = NextResponse.redirect(
                new URL("/auth/login", request.url),
            );

            response.cookies.delete("accessToken");

            return response;
        }

        userRole = (decoded.data as JwtPayload).role;
    }

    /**
     * Logged-in user should not access login/register
     */
    if (
        accessToken &&
        AUTH_ROUTES.some((route) => pathname.startsWith(route))
    ) {
        const dashboard =
            ROLE_DASHBOARD[userRole as keyof typeof ROLE_DASHBOARD];

        return NextResponse.redirect(new URL(dashboard || "/", request.url));
    }

    /**
     * Protect private routes
     */
    const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
        pathname.startsWith(route),
    );

    if (isProtectedRoute && !accessToken) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    /**
     * Role based dashboard protection
     */
    for (const route in DASHBOARD_ROLES) {
        if (pathname.startsWith(route)) {
            const requiredRole =
                DASHBOARD_ROLES[route as keyof typeof DASHBOARD_ROLES];

            if (userRole !== requiredRole) {
                return NextResponse.rewrite(new URL("/not-found", request.url));
            }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)",
    ],
};
