import SectionTitle from "../shared/SectionTitle";

export default function CategoriesSkeleton() {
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
                        {Array(4)
                            .fill(null)
                            .map((item: undefined, _i: number) => {
                                return (
                                    <div key={_i}>
                                        <div className="flex items-center justify-between px-5 py-3  rounded-2xl border-2">
                                            <div className="h-13">
                                                <h3 className="text-lg font-semibold tracking-tight">
                                                    LOADING...
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Explore properties
                                                </p>
                                            </div>

                                            <div className="flex h-10 w-10   rounded-full bg-primary/10   transition animate-pulse"></div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </div>
            </div>
        </section>
    );
}
