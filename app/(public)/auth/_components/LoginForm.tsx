"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useActionState, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createLogin } from "../_actions/authActions";
import { toast } from "@/components/ui/toast";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, action, isPending] = useActionState(createLogin, false);

  useEffect(() => {
    if (!state) return;

    if (!state.success) {
      toast.add({
        type: "error",
        description: state.message || "Login failed",
        priority: "high",
      });
    }
  }, [state]);

  return (
    <>
      <form action={action} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>

          <Input
            id="email"
            type="email"
            name="email"
            placeholder="name@example.com"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>

            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label
              htmlFor="remember"
              className="cursor-pointer text-sm font-normal"
            >
              Remember me
            </Label>
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg">
          {isPending ? "Submiting..." : "Sign In"}
        </Button>
      </form>

      <div className="space-y-5 mt-5">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>

          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-3 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        <Button type="button" variant="outline" className="w-full gap-2">
          <FcGoogle className="h-5 w-5" />
          Continue with Google
        </Button>
      </div>
    </>
  );
}
