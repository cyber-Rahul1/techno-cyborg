"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactFormSchema, ContactFormData } from "@/lib/validations";
import { PROJECT_TYPE_OPTIONS, TIMELINE_OPTIONS } from "@/lib/data";

interface ContactFormProps {
  initialService?: string;
}

export default function ContactForm({ initialService }: ContactFormProps) {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [confirmationDetails, setConfirmationDetails] = useState<{
    enquiryId?: string;
    message?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      projectType:
        (initialService as (typeof PROJECT_TYPE_OPTIONS)[number]) ||
        "Software Project Onboarding",
      projectRequirements: "",
      expectedTimeline: "Within 1 Month",
      additionalInformation: "",
      privacyConsent: false,
      website_trap: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to submit enquiry. Please verify inputs."
        );
      }

      setSubmissionStatus("success");
      setConfirmationDetails({
        enquiryId: result.enquiryId,
        message: result.message,
      });
      reset();
    } catch (err: unknown) {
      console.error("Submission failed:", err);
      setSubmissionStatus("error");
      const message =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again.";
      setErrorMessage(message);
    }
  };

  const inputBase =
    "w-full px-0 py-3 bg-transparent border-b text-sm sm:text-base text-black placeholder-[#B5B5B5] focus:outline-none transition-colors duration-300 rounded-none";

  return (
    <div className="w-full bg-white border border-[#E9E9E9] p-6 sm:p-10 lg:p-12">
      <div className="mb-10 space-y-2 border-b border-[#E9E9E9] pb-6">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
          (Project Inquiry)
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-black">
          Project Inquiry Form
        </h2>
        <p className="text-xs sm:text-sm text-[#595959]">
          Share your project details with us, and let&apos;s explore the next
          steps together.
        </p>
      </div>

      {submissionStatus === "success" && (
        <div className="mb-8 p-6 sm:p-8 bg-[#F5F5F5] border border-[#00a210] text-left space-y-3">
          <div className="flex items-center gap-2.5 text-[#00a210]">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="font-heading text-lg font-bold text-black">
              Enquiry Received Successfully
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
            {confirmationDetails?.message ||
              "Thank you for contacting Techno Cyborg Private Limited. Our consultancy team has received your project parameters and will contact you promptly."}
          </p>
          {confirmationDetails?.enquiryId && (
            <p className="font-mono text-xs text-[#595959]">
              Reference ID: {confirmationDetails.enquiryId}
            </p>
          )}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setSubmissionStatus("idle")}
              className="px-5 py-2.5 bg-black text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      )}

      {submissionStatus === "error" && (
        <div className="mb-8 p-4 bg-white border border-[#d90000] flex items-start gap-3 text-[#d90000]">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-semibold uppercase tracking-wider">
              Submission Notice
            </p>
            <p className="text-black">{errorMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Anti-spam honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          {...register("website_trap")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Full Name */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Full Name *
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              {...register("fullName")}
              className={`${inputBase} ${
                errors.fullName
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Company Name *
            </label>
            <input
              type="text"
              placeholder="Company or organization"
              {...register("companyName")}
              className={`${inputBase} ${
                errors.companyName
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            />
            {errors.companyName && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.companyName.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Email Address */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Email Address *
            </label>
            <input
              type="email"
              placeholder="work.email@company.com"
              {...register("email")}
              className={`${inputBase} ${
                errors.email
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000 or +91 98765 43210"
              {...register("phone")}
              className={`${inputBase} ${
                errors.phone
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Project Type */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Project Type *
            </label>
            <select
              {...register("projectType")}
              className={`${inputBase} cursor-pointer ${
                errors.projectType
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            >
              {PROJECT_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-black">
                  {opt}
                </option>
              ))}
            </select>
            {errors.projectType && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.projectType.message}
              </p>
            )}
          </div>

          {/* Expected Timeline */}
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-black mb-1">
              Expected Timeline *
            </label>
            <select
              {...register("expectedTimeline")}
              className={`${inputBase} cursor-pointer ${
                errors.expectedTimeline
                  ? "border-[#d90000] focus:border-[#d90000]"
                  : "border-[#E9E9E9] focus:border-black"
              }`}
            >
              {TIMELINE_OPTIONS.map((time) => (
                <option key={time} value={time} className="bg-white text-black">
                  {time}
                </option>
              ))}
            </select>
            {errors.expectedTimeline && (
              <p className="text-xs text-[#d90000] mt-1.5">
                {errors.expectedTimeline.message}
              </p>
            )}
          </div>
        </div>

        {/* Project Requirements */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959] mb-1">
            Project Requirements *
          </label>
          <textarea
            rows={4}
            placeholder="Outline your project scope, core objectives, current challenges, and expectations..."
            {...register("projectRequirements")}
            className={`${inputBase} resize-y ${
              errors.projectRequirements
                ? "border-[#d90000] focus:border-[#d90000]"
                : "border-[#E9E9E9] focus:border-black"
            }`}
          />
          {errors.projectRequirements && (
            <p className="text-xs text-[#d90000] mt-1.5">
              {errors.projectRequirements.message}
            </p>
          )}
        </div>

        {/* Additional Information */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959] mb-1">
            Additional Information (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="Any specific architectural preferences, constraints, or existing documentation..."
            {...register("additionalInformation")}
            className={`${inputBase} border-[#E9E9E9] focus:border-black resize-y`}
          />
        </div>

        {/* Privacy consent checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              {...register("privacyConsent")}
              className="mt-0.5 w-4 h-4 accent-black border-[#E9E9E9] rounded-none"
            />
            <span className="text-xs text-[#595959] leading-relaxed group-hover:text-black transition-colors">
              I consent to Techno Cyborg Private Limited processing my
              information to review this inquiry in accordance with the{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                className="text-black underline underline-offset-4 hover:opacity-70"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="text-xs text-[#d90000] mt-1.5">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submissionStatus === "loading"}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submissionStatus === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Project Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Project Enquiry</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
