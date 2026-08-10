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
                <form
                    onSubmit={handleSearch}
                    className="w-full max-w-4xl mx-auto"
                >
                    <div className="bg-card/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Location Input */}
                            <div className="flex flex-col space-y-2">
                                <label className="text-sm font-semibold text-foreground">
                                    Location
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="City, neighborhood..."
                                        value={location}
                                        onChange={(e) =>
                                            setLocation(e.target.value)
                                        }
                                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Property Type */}
                            <div className="flex flex-col space-y-2">
                                <label className="text-sm font-semibold text-foreground">
                                    Property Type
                                </label>
                                <select className="px-4 py-2 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground">
                                    <option value="">All Types</option>
                                    <option value="apartment">Apartment</option>
                                    <option value="house">House</option>
                                    <option value="studio">Studio</option>
                                    <option value="villa">Villa</option>
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="flex flex-col space-y-2">
                                <label className="text-sm font-semibold text-foreground">
                                    Budget
                                </label>
                                <select className="px-4 py-2 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground">
                                    <option value="">Any Price</option>
                                    <option value="0-1000">$0 - $1,000</option>
                                    <option value="1000-2000">
                                        $1,000 - $2,000
                                    </option>
                                    <option value="2000-5000">
                                        $2,000 - $5,000
                                    </option>
                                    <option value="5000+">$5,000+</option>
                                </select>
                            </div>
                        </div>

                        {/* Search Button */}
                        <div className="mt-6">
                            <Button
                                type="submit"
                                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg py-3 font-semibold flex items-center justify-center gap-2 transition-all duration-200"
                            >
                                <Search className="w-5 h-5" />
                                Search Properties
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}
