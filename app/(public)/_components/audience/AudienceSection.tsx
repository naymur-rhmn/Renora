import { Button } from "@/components/ui/button";
import SectionTitle from "../shared/SectionTitle";
import { ArrowRight, Check, Building2, Search, Plus } from "lucide-react";

const renterBenefits = [
    "Discover properties that fit your needs",
    "Compare rent, location, and amenities",
    "Send rental requests with ease",
];
const ownerBenefits = [
    "List your property in minutes",
    "Reach potential tenants faster",
    "Manage rental requests with ease",
];

export default function AudienceSection() {
    return (
        <section className="section-margin">
            <div className="container-wrapper">
                <SectionTitle
                    title={"Find Your Place. List Your Property."}
                    subtitle="It's easy for all users"
                />

                {/* Split section */}
                <div className="gap-between-title">
                    <div className="grid gap-5 lg:grid-cols-2">
                        {/* Renters */}
                        <div className="group relative min-h-[500px] overflow-hidden rounded-3xl border bg-muted">
                            {/* Background image */}
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                                alt=""
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
                            {/* Content */}
                            <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-10 lg:p-12">
                                <div className="flex items-center justify-between">
                                    <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                                        <Search className="size-5" />
                                    </div>
                                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                                        For Renters
                                    </span>
                                </div>
                                <div className="">
                                    <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                        Looking for a place to call home?
                                    </h3>
                                    <p className="mt-4 max-w-md leading-7 text-white/75">
                                        Explore carefully listed properties,
                                        compare your options, and find a place
                                        that fits your lifestyle.
                                    </p>
                                    <ul className="mt-6 space-y-3">
                                        {renterBenefits.map((benefit) => (
                                            <li
                                                key={benefit}
                                                className="flex items-center gap-3 text-sm text-white/90"
                                            >
                                                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                                                    <Check className="size-3" />
                                                </span>
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button
                                        size="lg"
                                        className="mt-8 rounded-xl bg-white text-black hover:bg-white/90"
                                    >
                                        Explore Listings
                                        <ArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                        {/* Property Owners */}
                        <div className="group relative min-h-[500px] overflow-hidden rounded-3xl border bg-muted">
                            {/* Background image */}
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
                                alt=""
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
                            {/* Content */}
                            <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-10 lg:p-12">
                                <div className="flex items-center justify-between">
                                    <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                                        <Building2 className="size-5" />
                                    </div>
                                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                                        For Property Owners
                                    </span>
                                </div>
                                <div className="max-w-lg">
                                    <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                        Have a property ready to rent?
                                    </h3>
                                    <p className="mt-4 max-w-md leading-7 text-white/75">
                                        Put your property in front of potential
                                        tenants and manage your rental journey
                                        from one place.
                                    </p>
                                    <ul className="mt-6 space-y-3">
                                        {ownerBenefits.map((benefit) => (
                                            <li
                                                key={benefit}
                                                className="flex items-center gap-3 text-sm text-white/90"
                                            >
                                                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                                                    <Check className="size-3" />
                                                </span>
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button
                                        size="lg"
                                        variant="secondary"
                                        className="mt-8 rounded-xl"
                                    >
                                        <Plus /> List Your Property
                                        <ArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
