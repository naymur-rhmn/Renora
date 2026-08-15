import SectionTitle from "../shared/SectionTitle";
import { IProperty } from "../../_interface/interface";
import PropertyCard from "./PropertyCard";

export default async function FeaturedListings() {
    const data = await fetch(`${process.env.BACKEND_API_URL}/api/properties`);
    const properties = await data.json();
    const propertiesSlice = properties.data.slice(0, 4);

    return (
        <section className="section-margin">
            <div className="container-wrapper">
                <SectionTitle
                    title={"Popular Listings"}
                    subtitle={"Find property that matches your needs."}
                />
                <div className="gap-between-title">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {propertiesSlice.map((property: IProperty) => {
                            return (
                                <PropertyCard
                                    key={property.id}
                                    property={property}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
