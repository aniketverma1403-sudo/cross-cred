
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const onboardingSchema = z.object({
  dateOfBirth: z.string().min(1, "Date of birth is required."),

  countryOfOrigin: z.string().min(1, "Select your country of origin."),

  currentCountry: z.string().min(1, "Select your current country."),

  employmentStatus: z.string().min(1, "Select employment status."),

  incomeCurrency: z.string().min(1, "Select your income currency."),
});

type OnboardingValues = z.infer<typeof onboardingSchema>;

export function OnboardingForm() {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
  });

  const onSubmit = async (data: OnboardingValues) => {
    setMessage("");

    // Profile persistence will be implemented with the backend.
    console.log("Onboarding form validated:", data);

    setMessage(
      "Your onboarding information passed validation. Profile saving is not connected yet."
    );
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-9">

      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-teal">
          APPLICANT PROFILE · STEP 1
        </p>

        <h2 className="mt-3 text-2xl font-bold text-brand-navy">
          Tell us about yourself
        </h2>

        <p className="mt-2 text-sm leading-6 text-brand-slate">
          Provide some basic information to start your international
          financial profile.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >

        {/* Date of Birth */}
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">
            Date of Birth
          </Label>

          <Input
            id="dateOfBirth"
            type="date"
            {...register("dateOfBirth")}
          />

          {errors.dateOfBirth && (
            <p className="text-xs text-red-600">
              {errors.dateOfBirth.message}
            </p>
          )}
        </div>

        {/* Country of Origin */}
        <div className="space-y-2">
          <Label htmlFor="countryOfOrigin">
            Country of Origin
          </Label>

          <select
            id="countryOfOrigin"
            {...register("countryOfOrigin")}
            className="h-10 w-full rounded-md border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:ring-2 focus:ring-brand-teal/30"
          >
            <option value="">Select country</option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other</option>
          </select>

          {errors.countryOfOrigin && (
            <p className="text-xs text-red-600">
              {errors.countryOfOrigin.message}
            </p>
          )}
        </div>

        {/* Current Country */}
        <div className="space-y-2">
          <Label htmlFor="currentCountry">
            Current Country of Residence
          </Label>

          <select
            id="currentCountry"
            {...register("currentCountry")}
            className="h-10 w-full rounded-md border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:ring-2 focus:ring-brand-teal/30"
          >
            <option value="">Select country</option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other</option>
          </select>

          {errors.currentCountry && (
            <p className="text-xs text-red-600">
              {errors.currentCountry.message}
            </p>
          )}
        </div>

        {/* Employment */}
        <div className="space-y-2">
          <Label htmlFor="employmentStatus">
            Employment Status
          </Label>

          <select
            id="employmentStatus"
            {...register("employmentStatus")}
            className="h-10 w-full rounded-md border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:ring-2 focus:ring-brand-teal/30"
          >
            <option value="">Select employment status</option>
            <option value="Employed">Employed</option>
            <option value="Self-employed">Self-employed</option>
            <option value="Business Owner">Business Owner</option>
            <option value="Student">Student</option>
            <option value="Unemployed">Unemployed</option>
          </select>

          {errors.employmentStatus && (
            <p className="text-xs text-red-600">
              {errors.employmentStatus.message}
            </p>
          )}
        </div>

        {/* Income Currency */}
        <div className="space-y-2">
          <Label htmlFor="incomeCurrency">
            Primary Income Currency
          </Label>

          <select
            id="incomeCurrency"
            {...register("incomeCurrency")}
            className="h-10 w-full rounded-md border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:ring-2 focus:ring-brand-teal/30"
          >
            <option value="">Select currency</option>
            <option value="USD">USD — US Dollar</option>
            <option value="INR">INR — Indian Rupee</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="AUD">AUD — Australian Dollar</option>
            <option value="EUR">EUR — Euro</option>
          </select>

          {errors.incomeCurrency && (
            <p className="text-xs text-red-600">
              {errors.incomeCurrency.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full bg-brand-teal text-white hover:bg-brand-teal/90"
        >
          {isSubmitting ? "Please wait..." : "Continue"}
        </Button>

        {message && (
          <p role="status" className="rounded-lg bg-brand-teal-light p-3 text-sm text-brand-teal">
            {message}
          </p>
        )}

      </form>
    </div>
  );
}
