"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
    const [searchQuery, setSearchQuery] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Searching for:", { searchQuery, location });
    };

    return (
        <section className="relative w-full h-125 md:h-150 lg:h-175 overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80")',
                }}
            />

            {/* Overlay with shadcn colors */}
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-transparent" />

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
                {/* Text Content */}
                <div className="w-full max-w-3xl mx-auto text-center mb-12">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                        Find Your Perfect Rental
                    </h1>
                    <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                        Discover amazing properties and connect with property
                        owners. Your dream home is just a search away.
                    </p>
                </div>

                {/* Search Bar */}
            </div>
        </section>
    );
}
