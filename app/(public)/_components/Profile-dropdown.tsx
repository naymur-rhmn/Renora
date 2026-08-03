"use client";

import Link from "next/link";
import { CircleUserRound, LogIn, UserPlus, User } from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ProfileDropdownProps = {
    isLoggedIn?: boolean;
    handleUserLogout: (action: string) => Promise<void>;
};

export function ProfileDropdown({
    isLoggedIn,
    handleUserLogout,
}: ProfileDropdownProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <div
                    className="p-2.5 rounded-full hover:bg-secondary transition-all duration-200 group shadow-sm"
                    aria-label="Open profile menu"
                >
                    <User className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                </div>
            </DropdownMenuTrigger>

            {!isLoggedIn ? (
                <DropdownMenuContent
                    align="end"
                    className="w-52 rounded-xl p-2"
                >
                    <Link
                        href="/auth/login"
                        className="flex cursor-pointer items-center gap-3 rounded-md"
                    >
                        <DropdownMenuItem>
                            <LogIn className="size-4" />
                            <span>Login</span>
                        </DropdownMenuItem>
                    </Link>

                    <Link
                        href="/auth/register"
                        className="flex cursor-pointer items-center gap-3 rounded-md"
                    >
                        <DropdownMenuItem>
                            <UserPlus className="size-4" />
                            <span>Create Account</span>
                        </DropdownMenuItem>
                    </Link>
                </DropdownMenuContent>
            ) : (
                <DropdownMenuContent
                    align="end"
                    className="w-52 rounded-xl p-2"
                >
                    <Link
                        href="/"
                        className="flex cursor-pointer items-center gap-3 rounded-md"
                    >
                        <DropdownMenuItem>
                            <LogIn className="size-4" />
                            <span>My Profile</span>
                        </DropdownMenuItem>
                    </Link>

                    <div
                        onClick={async () => {
                            await handleUserLogout("logout");
                        }}
                        className="flex cursor-pointer items-center gap-3 rounded-md"
                    >
                        <DropdownMenuItem>
                            <UserPlus className="size-4" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </div>
                </DropdownMenuContent>
            )}
        </DropdownMenu>
    );
}
