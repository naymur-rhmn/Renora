import Image from "next/image";
import LoginForm from "../_components/LoginForm";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="max-w-7xl mx-auto px-8">
      <div className="flex bg-[#F6F8F9] border my-6 rounded-xl  text-secondary-foreground">
        <div className="hidden md:block w-full flex-1 h-190">
          <Image
            src="/login/login-screen-main.jpg"
            width={700}
            height={480}
            alt="Picture of the author"
            className="rounded-l-xl h-full"
          />
        </div>
        <div className="flex-1 py-4">
          <div className="flex flex-col items-center justify-center h-full">
            {/* login form */}
            <div>
              <Card className="mx-auto w-full max-w-md shadow-sm">
                <CardContent className="p-8">
                  <div className="mb-8 space-y-2 text-center">
                    <h1 className="text-3xl font-bold tracking-tight">
                      Welcome Back
                    </h1>
                    <p className="text-muted-foreground">
                      Sign in to continue to your Renora account.
                    </p>
                  </div>

                  <LoginForm />

                  <p className="text-center text-sm text-muted-foreground mt-5">
                    Don't have an account?{" "}
                    <Link
                      href="/auth/register"
                      className="font-medium text-primary hover:underline"
                    >
                      Create one
                    </Link>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
