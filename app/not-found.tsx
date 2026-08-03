import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <section className="flex min-h-[calc(100vh-4rem)] items-center">
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-8 lg:px-14">
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-8 inline-flex rounded-full border bg-muted p-5">
                        <SearchX className="h-10 w-10 text-primary" />
                    </div>

                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                        Error 404
                    </p>

                    <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
                        Page Not Found
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        The page you're looking for doesn't exist, may have been
                        moved, or the URL is incorrect.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <Button size="lg">
                            <Link href="/" className="flex items-center gap-2">
                                <Home className="mr-2 h-4 w-4" />
                                Back to Home
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-14">
                        <span className="text-8xl font-black tracking-tighter text-muted/40 md:text-9xl">
                            404
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
