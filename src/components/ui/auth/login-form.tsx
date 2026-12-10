
"use client";

import { useState } from "react";
import Link from "next/link";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/auth/password-input";

import { ShieldCheck } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),

  password: z.string().min(
    8,
    "Password must contain at least 8 characters."
  ),

  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setMessage("");

    // Authentication backend will be connected later.
    console.log("Login form validated:", {
      email: data.email,
      rememberMe: data.rememberMe,
    });

    setMessage(
      "Form validation successful. Authentication is not connected yet."
    );
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-9">

      {/* Heading */}
      <div className="mb-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal-light">
          <ShieldCheck className="text-brand-teal" size={25} />
        </div>

        <h2 className="text-2xl font-bold text-brand-navy">
          Welcome back
        </h2>

        <p className="mt-2 text-sm text-brand-slate">
          Sign in to your CrossCred account.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address
          </Label>

          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
          />

          {errors.email && (
            <p className="text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">
              Password
            </Label>

            <Link
              href="#"
              className="text-xs font-medium text-brand-teal hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <PasswordInput
            id="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            {...register("password")}
          />

          {errors.password && (
            <p className="text-xs text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember Me */}
        <label className="flex cursor-pointer items-center gap-2 text-sm text-brand-slate">
          <input
            type="checkbox"
            className="h-4 w-4 accent-brand-teal"
            {...register("rememberMe")}
          />
          Remember me
        </label>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full bg-brand-teal text-white hover:bg-brand-teal/90"
        >
          {isSubmitting ? "Please wait..." : "Sign In"}
        </Button>

        {message && (
          <p
            role="status"
            className="rounded-lg bg-brand-teal-light p-3 text-sm text-brand-teal"
          >
            {message}
          </p>
        )}

      </form>

      {/* Registration Link */}
      <div className="mt-7 border-t border-brand-border pt-6 text-center">
        <p className="text-sm text-brand-slate">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-brand-teal hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-brand-slate">
        Your financial information deserves responsible protection.
      </p>

    </div>
  );
}
