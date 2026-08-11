import { Card, CardContent } from "@/components/ui/card";

import { IProperty } from "../../_interface/interface";
import Image from "next/image";
import { Badge, Bath, BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@base-ui/react";

type PropertyCardProps = {
    property: IProperty;
};

export default async function PropertyCard({ property }: PropertyCardProps) {
    return (
        <Card className="group overflow-hidden rounded-2xl border bg-card p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            {/* Image */}
            <div className="relative aspect-4/3 overflow-hidden">
                <Image
                    src={
                        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvcGVydHl8ZW58MHx8MHx8fDA%3D"
                    }
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                    <Badge className="bg-background/90 text-foreground shadow-sm backdrop-blur hover:bg-background">
                        {property.status}
                    </Badge>

                    <Button
                        variant="secondary"
                        size="icon"
                        className="size-9 rounded-full bg-background/90 shadow-sm backdrop-blur hover:bg-background"
                    >
                        <Heart className="size-4" />
                        <span className="sr-only">Add to favorites</span>
                    </Button>
                </div>
            </div>

            {/* Content */}
            <CardContent className="space-y-4 p-4">
                <div className="space-y-1">
                    <h3 className="line-clamp-1 text-lg font-semibold tracking-tight">
                        {property.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5 shrink-0" />
                        <span className="line-clamp-1">
                            {property.city}, {property.division}
                        </span>
                    </div>
                </div>

                {/* Property features */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <BedDouble className="size-4" />
                        <span>{property.bedrooms} Beds</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Bath className="size-4" />
                        <span>{property.bathrooms} Baths</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Ruler className="size-4" />
                        <span>{property.area} ft²</span>
                    </div>
                </div>

                <Separator />

                {/* Price + action */}
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xl font-bold tracking-tight">
                            ${property.rent.toLocaleString()}
                            <span className="ml-1 text-sm font-normal text-muted-foreground">
                                /{property.rentalType.toLowerCase()}
                            </span>
                        </p>
                    </div>

                    <Button size="sm" className="rounded-lg">
                        View Details
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
