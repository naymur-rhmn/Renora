import { Bath, BedDouble, Heart, Ruler } from "lucide-react";
import PropertyFilters from "../_components/properties/PropertyFilters";
import Image from "next/image";
import Link from "next/link";

export default async function PropertyPage() {
    const data = await fetch(`${process.env.BACKEND_API_URL}/api/properties`);
    const properties = await data.json();
    return (
        <section>
            <div className="container-wrapper">
                <PropertyFilters />

                {/* properties */}
                <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8  place-items-center sm:place-items-baseline mb-12">
                    {properties.data.map((property: any) => {
                        return (
                            <Link
                                href={`/properties/${property.id}`}
                                key={property.id}
                            >
                                <div className="max-w-84">
                                    <div className="shadow-accent-foreground shadow">
                                        <div>
                                            <Image
                                                src={
                                                    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvcGVydHl8ZW58MHx8MHx8fDA%3D"
                                                }
                                                alt="property"
                                                width={600}
                                                height={500}
                                            ></Image>
                                        </div>

                                        <div className="py-10 px-6">
                                            <div className="flex justify-between items-center mb-4 ">
                                                <p className="text-2xl font-bold">
                                                    ${property.rent} USD
                                                </p>
                                                <Heart />
                                            </div>

                                            <h3 className="text-base font-medium mb-2">
                                                {property.title}
                                            </h3>
                                            {/* specs */}
                                            <div>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-1.5">
                                                        <BedDouble className="size-4" />
                                                        <span>
                                                            {property.bedrooms}{" "}
                                                            Beds
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-1.5">
                                                        <Bath className="size-4" />
                                                        <span>
                                                            {property.bathrooms}{" "}
                                                            Baths
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-1.5">
                                                        <Ruler className="size-4" />
                                                        <span>
                                                            {property.area} ft²
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
