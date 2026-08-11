import { Suspense } from "react";
import Categories from "./_components/categories/Categories";
import HeroSection from "./_components/hero/HeroSection";
import CategoriesSkeleton from "./_components/categories/CategoriesSkeleton";
import FeaturedListings from "./_components/featuredListings/FeaturedListings";
import AudienceSection from "./_components/audience/AudienceSection";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <Suspense fallback={<CategoriesSkeleton />}>
                <Categories />
            </Suspense>
            <FeaturedListings />
            <AudienceSection />
        </>
    );
}
