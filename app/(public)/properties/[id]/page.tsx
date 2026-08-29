import {
    BathIcon,
    BedDouble,
    Building,
    Calendar,
    CarFrontIcon,
    Check,
    Clock,
    Component,
    CookingPot,
    MapPin,
    X,
} from "lucide-react";
import { formatDate } from "../../_components/properties/FormatDate";
import PropertyCarousel from "../../_components/properties/PropertyCarousel";
import { IProperty } from "../../_interface/interface";
import Link from "next/link";
import FeatureItem from "../../_components/properties/FeatureItem";
import PropertyGallery from "../../_components/properties/PropertyCarousel";

export default async function page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const data = await fetch(
        `${process.env.BACKEND_API_URL}/api/properties/${id}`,
    );
    const property: IProperty = (await data.json()).data;
    const date = formatDate(property.createdAt);
    const timeStr = new Date(property.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    // console.log(property);

    const placeholderImage = {
        id: "0",
        url: "https://via.placeholder.com/800x600?text=No+Image+Available",
        publicId: "",
        sortOrder: 0,
        propertyId: "",
        createdAt: "",
        deletedAt: "",
    };

    return (
        <section className="">
            <div className="container-wrapper">
                {/* image carousel */}
                <div className="px-0">
                    <PropertyGallery
                        images={
                            property.images ?? [
                                placeholderImage,
                                placeholderImage,
                                placeholderImage,
                            ]
                        }
                    />
                </div>
                <div className="mt-8"></div>

                <div className="px-12">
                    <div className="grid grid-cols-12 gap-4">
                        {/* property info */}
                        <div className="lg:col-span-8 col-span-12  p-4">
                            <div className="lg:flex lg:items-center lg:justify-between">
                                <div className="text-center lg:text-left flex flex-col gap-2">
                                    <p className="text-[34px] font-bold text-primary">
                                        ${property.rent} USD
                                    </p>
                                    <div className="mx-w-1/2">
                                        <p className="font-medium">
                                            {property.title}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-8 flex-wrap justify-center mt-4">
                                    <div className="flex flex-col items-center">
                                        <div className="flex gap-2 items-center ">
                                            <BedDouble size={18} />
                                            <span className="font-semibold">
                                                {property.bedrooms}
                                            </span>
                                        </div>
                                        <span className="text-sm font-semibold text-muted-foreground">
                                            Bedrooms
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="flex gap-2 items-center ">
                                            <BathIcon size={18} />
                                            <span className="font-semibold">
                                                {property.bathrooms}
                                            </span>
                                        </div>
                                        <span className="text-sm font-semibold text-muted-foreground">
                                            Bathroom
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="flex gap-2 items-center ">
                                            <CarFrontIcon size={18} />
                                            <span className="font-semibold">
                                                {property.parking ? (
                                                    <Check size={24} />
                                                ) : (
                                                    <X size={24} />
                                                )}
                                            </span>
                                        </div>
                                        <span className="text-sm font-semibold text-muted-foreground">
                                            Gurage
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10">
                                <div className="flex flex-wrap justify-between gap-y-6 gap-x-4 md:w-2/3">
                                    <div className="">
                                        <p className="text-sm font-medium">
                                            Available From
                                        </p>
                                        <p className="text-primary mt-1">
                                            {date}
                                        </p>
                                    </div>
                                    <div className="">
                                        <p className="text-sm font-medium">
                                            Security Deposit
                                        </p>
                                        <p className="text-primary mt-1">
                                            $
                                            {property.securityDeposit
                                                ? property.securityDeposit
                                                : "00"}{" "}
                                            USD
                                        </p>
                                    </div>
                                    <div className="">
                                        <p className="text-sm font-medium">
                                            Rent Period
                                        </p>
                                        <p className="text-primary mt-1">
                                            {
                                                property.availableRentalPeriodMonth
                                            }{" "}
                                            Month
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* rental request */}
                        <div className="lg:col-span-4 col-span-12 bg-green-500 p-4">
                            Item 2 (30%)
                        </div>
                        {/* property details */}
                        <div className="lg:col-span-8 col-span-12 p-4">
                            <div>
                                {/* on page navigation */}
                                <div>
                                    <div className="flex gap-12 border-t border-b">
                                        <Link
                                            href={"#overview"}
                                            className="py-4 border-b-2 border-primary font-semibold"
                                        >
                                            Overview
                                        </Link>
                                        <Link
                                            href={"#features"}
                                            className="py-4 active:border-b-2 border-primary font-semibold"
                                        >
                                            Features
                                        </Link>
                                    </div>
                                </div>

                                {/* overview */}
                                <div className="mt-8">
                                    <div className="flex flex-col gap-6">
                                        <h2 className="text-4xl font-semibold text-secondary">
                                            {property.title}
                                        </h2>
                                        <div className="flex gap-8 flex-wrap justify-start">
                                            <div>
                                                {property.category?.name ===
                                                "LAND" ? (
                                                    <p className=" text-sm font-medium">
                                                        Land Size
                                                    </p>
                                                ) : (
                                                    <p className="text-sm font-medium">
                                                        Floor Size
                                                    </p>
                                                )}
                                                <p className="text-primary mt-1">
                                                    {property.area} ft
                                                    <sup>2</sup>
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-sm font-medium">
                                                    Property Type
                                                </p>
                                                <p className="text-primary mt-1">
                                                    {property.category?.name}
                                                </p>
                                            </div>
                                        </div>
                                        <p>{property.description}</p>
                                    </div>
                                    {/*  */}
                                </div>

                                {/* separator */}
                                <div className="h-2 bg-gray-300 mt-8"></div>

                                {/* features  */}
                                <div className="mt-8">
                                    <h2 className="text-4xl font-semibold text-secondary">
                                        Features
                                    </h2>
                                    <div className=" mt-8">
                                        {property.category?.name !== "LAND" ? (
                                            <div>
                                                <div>
                                                    <h4 className="text-lg font-semibold text-black">
                                                        Interior
                                                    </h4>
                                                    <div className="flex gap-12 flex-wrap justify-start mt-4">
                                                        {property.bedrooms && (
                                                            <FeatureItem
                                                                Icon={BedDouble}
                                                                feat={`${property.bedrooms} Bedrooms`}
                                                            />
                                                        )}
                                                        {property.bathrooms && (
                                                            <FeatureItem
                                                                Icon={BathIcon}
                                                                feat={`${property.bathrooms} Bathrooms`}
                                                            />
                                                        )}
                                                        {property.bedrooms &&
                                                            property.bathrooms && (
                                                                <FeatureItem
                                                                    Icon={
                                                                        CookingPot
                                                                    }
                                                                    feat={`1 kitchen`}
                                                                />
                                                            )}
                                                        {property.furnished && (
                                                            <FeatureItem
                                                                Icon={Component}
                                                                feat={`${property.furnished}`}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="mt-8">
                                                    <h4 className="text-lg font-semibold text-black">
                                                        Exterior
                                                    </h4>
                                                    <div className="flex gap-12 flex-wrap justify-start mt-4">
                                                        {property.parking && (
                                                            <FeatureItem
                                                                Icon={
                                                                    CarFrontIcon
                                                                }
                                                                feat={`Parking Spaces`}
                                                            />
                                                        )}
                                                    </div>
                                                </div>

                                                {(property.floor ||
                                                    property.totalFloors) && (
                                                    <div className="mt-8">
                                                        <h4 className="text-lg font-semibold text-black">
                                                            Plan
                                                        </h4>

                                                        <div className="flex gap-12 flex-wrap justify-start mt-4">
                                                            {property.floor && (
                                                                <FeatureItem
                                                                    Icon={
                                                                        Building
                                                                    }
                                                                    feat={`On Floor: ${property.floor}`}
                                                                />
                                                            )}
                                                            {property.totalFloors && (
                                                                <FeatureItem
                                                                    Icon={
                                                                        Building
                                                                    }
                                                                    feat={`Total Floors: ${property.totalFloors}`}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="mt-8">
                                                    <h4 className="text-lg font-semibold text-black">
                                                        Address
                                                    </h4>
                                                    <div className="flex gap-12 flex-wrap justify-start mt-4">
                                                        <FeatureItem
                                                            Icon={MapPin}
                                                            feat={`${property.address}`}
                                                        />
                                                        <FeatureItem
                                                            Icon={MapPin}
                                                            feat={`${property.city}, ${property.division}, ${property.country}`}
                                                        />
                                                        {property.gMapLocation && (
                                                            <a
                                                                href={`${property.gMapLocation}`}
                                                                target="_blank"
                                                            >
                                                                <FeatureItem
                                                                    Icon={
                                                                        MapPin
                                                                    }
                                                                    feat={`${property.gMapLocation}`}
                                                                />
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="mt-8">
                                                    <h4 className="text-lg font-semibold text-black">
                                                        Listing Info
                                                    </h4>
                                                    <div className="flex gap-12 flex-wrap justify-start mt-4">
                                                        <FeatureItem
                                                            Icon={Calendar}
                                                            feat={`Date Listed: ${new Date(property.createdAt).toLocaleDateString("en-CA")}`}
                                                        />
                                                        <FeatureItem
                                                            Icon={Clock}
                                                            feat={`Time Listed: ${timeStr}`}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <h4 className="text-lg font-semibold text-accent">
                                                    Land Features
                                                </h4>
                                                <div className="flex gap-8 flex-wrap justify-start mt-2"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="h-2 bg-gray-300 mt-14"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
