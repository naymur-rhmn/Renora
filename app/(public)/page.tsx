import { Suspense } from "react";
import Categories from "./_components/categories/Categories";
import HeroSection from "./_components/hero/HeroSection";
import CategoriesSkeleton from "./_components/categories/CategoriesSkeleton";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <Suspense fallback={<CategoriesSkeleton />}>
                <Categories />
            </Suspense>
        </>
    );
}
