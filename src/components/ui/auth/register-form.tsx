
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

import { UserPlus } from "lucide-react";

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name."),

    email: z.string().email("Enter a valid email address."),

    password: z.string()
      .min(8, "Password must contain at least 8 characters.")
      .regex(/[A-Z]/, "Include at least one uppercase letter.")
      .regex(/[0-9]/, "Include at least one number."),

    confirmPassword: z.string(),

    acceptTerms: z.boolean().refine(
      (value) => value === true,
      "You must accept the terms to continue."
    ),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  );

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setMessage("");

    // Account creation will be implemented in the backend phase.
    console.log("Registration form validated:", {
      fullName: data.fullName,
      email: data.email,
    });

    setMessage(
      "Registration form validated successfully. Account creation is not connected yet."
    );
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-9">

      {/* Heading */}
      <div className="mb-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal-light">
          <UserPlus className="text-brand-teal" size={25} />
        </div>

        <h2 className="text-2xl font-bold text-brand-navy">
          Create your account
        </h2>

        <p className="mt-2 text-sm text-brand-slate">
          Start building your international financial profile.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >

        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName">
            Full Name
          </Label>

          <Input
            id="fullName"
            placeholder="Enter your full name"
            autoComplete="name"
            {...register("fullName")}
          />

          {errors.fullName && (
            <p className="text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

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
          <Label htmlFor="password">
            Password
          </Label>

          <PasswordInput
            id="password"
            placeholder="Create a password"
            autoComplete="new-password"
            {...register("password")}
          />

          {errors.password && (
            <p className="text-xs text-red-600">
              {errors.password.message}
            </p>
          )}

          <p className="text-xs text-brand-slate">
            Minimum 8 characters, one uppercase letter and one number.
          </p>
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">
            Confirm Password
          </Label>

          <PasswordInput
            id="confirmPassword"
            placeholder="Confirm your password"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />

          {errors.confirmPassword && (
            <p className="text-xs text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Terms */}
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-brand-slate">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-brand-teal"
              {...register("acceptTerms")}
            />

            <span>
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </label>

          {errors.acceptTerms && (
            <p className="mt-2 text-xs text-red-600">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full bg-brand-teal text-white hover:bg-brand-teal/90"
        >
          {isSubmitting ? "Please wait..." : "Create Account"}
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

      {/* Login Link */}
      <div className="mt-7 border-t border-brand-border pt-6 text-center">
        <p className="text-sm text-brand-slate">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-teal hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>

    </div>
  );
}
