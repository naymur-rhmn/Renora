import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import SectionTitle from "../shared/SectionTitle";
import {
    Building2,
    House,
    LandPlot,
    Building,
    BedDouble,
    Store,
    Warehouse,
    LucideIcon,
    MapPinHouse,
} from "lucide-react";
import { getCategories } from "@/service/getCategories";
import { Category } from "../../types";

export default async function Categories() {
    const data = await getCategories();
    const categories = data.data.categories;
    console.log(categories);
    const categoryIcons: Record<string, LucideIcon> = {
        APARTMENT: Building2,
        HOUSE: House,
        LAND: LandPlot,
        OFFICE: Building,
        ROOM: BedDouble,
        SHOP: Store,
        WAREHOUSE: Warehouse,
    };

    const categoryWithIcon = categories.map((category: Category) => ({
        ...category,
        icon: categoryIcons[category.name],
    }));

    return (
        <section className="section-margin">
            <div className="container-wrapper">
                {/* section title */}
                <SectionTitle
                    title={"Popular Categories"}
                    subtitle={
                        "Find the perfect property that matches your needs."
                    }
                />
                <div className="mt-16">
                    <div className="grid gap-6 md:grid-cols-4 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
                        {categoryWithIcon.map((category: Category) => {
                            return (
                                <Card
                                    key={category.id}
                                    className="group overflow-hidden rounded-3xl border bg-card p-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
                                >
                                    <CardContent className="flex items-center justify-between px-5 py-4">
                                        <div>
                                            <h3 className="text-lg font-semibold tracking-tight">
                                                {category.name}
                                            </h3>

                                            <p className="text-sm text-muted-foreground">
                                                Explore properties
                                            </p>
                                        </div>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                                            {category.icon ? (
                                                <category.icon />
                                            ) : (
                                                <MapPinHouse />
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
