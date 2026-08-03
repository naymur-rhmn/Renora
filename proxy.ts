import { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { jwtUtils } from "./utils/jwt";

const AUTH_ROUTES = ["/auth/login", "/auth/register"];

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const accessToken = request.cookies.get("accessToken")?.value;

    let userRole: string | null = null;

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

    // Logged-in users shouldn't access login/register
    if (accessToken && AUTH_ROUTES.includes(pathname)) {
        switch (userRole) {
            case "TENANT":
                return NextResponse.redirect(
                    new URL("/dashboard/tenant", request.url),
                );

            case "LANDLORD":
                return NextResponse.redirect(
                    new URL("/dashboard/landlord", request.url),
                );

            case "ADMIN":
                return NextResponse.redirect(
                    new URL("/dashboard/admin", request.url),
                );

            default:
                return NextResponse.redirect(new URL("/", request.url));
        }
    }

    // Protect dashboard only
    if (pathname.startsWith("/dashboard")) {
        if (!accessToken) {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }

        if (pathname.startsWith("/dashboard/tenant") && userRole !== "TENANT") {
            return NextResponse.rewrite(new URL("/not-found", request.url));
        }

        if (
            pathname.startsWith("/dashboard/landlord") &&
            userRole !== "LANDLORD"
        ) {
            return NextResponse.rewrite(new URL("/not-found", request.url));
        }

        if (pathname.startsWith("/dashboard/admin") && userRole !== "ADMIN") {
            return NextResponse.rewrite(new URL("/not-found", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)",
    ],
};
