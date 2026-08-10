"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";
import Logo from "./Logo";
import { ProfileDropdown } from "./Profile-dropdown";
import { IUser } from "../../_interface/interface";
import { logout } from "@/service/logout";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";

type User = {
    success: boolean;
    message: string;
    data: {
        user: IUser;
    };
};
type NavbarProps = {
    user: User;
};

export default function Navbar({ user }: NavbarProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const isLoggedIn = user.success;
    const router = useRouter();

    const navLinks = [
        { href: "/properties", label: "Properties" },
        { href: "/create-property", label: "Create Rental" },
        { href: "/", label: "About" },
        { href: "/", label: "Pricing" },
    ];

    const handleUserLogout = async (action: string) => {
        if (action === "logout") {
            await logout();
            toast.add({
                title: "success",
                description: "Logout success",
            });
            router.push("/auth/login");
        }
    };

    return (
        <header>
            <div className="bg-card/90 backdrop-blur-lg border-b border-border sticky top-0 w-full z-40 shadow-sm">
                <div className="container-wrapper">
                    <div className="flex justify-between items-center h-16">
                        {/* Left - Menu Icon and Logo */}
                        <div className="flex items-center gap-4 ">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="hidden p-2 rounded-lg hover:bg-secondary transition-all duration-200 group "
                                aria-label="Open menu"
                            >
                                <Menu className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                            </button>
                            <Link href="/">
                                <Logo />
                            </Link>
                        </div>

                        {/* Center - Navigation Menu (Desktop only) */}
                        <nav className="hidden md:flex items-center gap-12">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href + link.label}
                                    href={link.href}
                                    className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium text-sm relative group"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                                </Link>
                            ))}
                        </nav>

                        {/* Right - Profile Dropdown */}
                        <ProfileDropdown
                            isLoggedIn={isLoggedIn}
                            handleUserLogout={handleUserLogout}
                        />
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </header>
    );
}
