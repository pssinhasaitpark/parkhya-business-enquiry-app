"use client";

import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Select from "react-select";
// @ts-expect-error - Package does not provide TypeScript declarations
import countryList from "react-select-country-list";

import {
  FaUser,
  FaEnvelope,
  FaBuilding,
  FaPhoneAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaShieldAlt,
  FaCheckCircle,
  FaBriefcase,
  FaGlobe,
  FaRegClock,
} from "react-icons/fa";
import { useMutation } from "@tanstack/react-query";
import { submitEnquiry } from "@/services/enquiry.service";
// import PhoneInput from "react-phone-number-input";
// import "react-phone-number-input/style.css";
// import type { Value } from "react-phone-number-input";
import dynamic from "next/dynamic";
import "react-international-phone/style.css";
import { useState } from "react";


const PhoneInput = dynamic(
  () =>
    import("react-international-phone").then(
      (mod) => mod.PhoneInput
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[48px] w-full animate-pulse rounded-lg bg-slate-100" />
    ),
  }
);



type CountryOption = {
  label: string;
  value: string;
};
// -------------------- VALIDATION --------------------

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),

  email: z
    .string()
    .trim()
    .min(1, "Business email is required")
    .email("Please enter a valid email address"),

  companyName: z.string().optional(),
  designation: z.string().optional(),

  // mobile: z
  //   .string()
  //   .max(15, "Maximum 15 digits allowed")
  //   .regex(/^\d*$/, "Only numbers are allowed")
  //   .optional(),

  // whatsapp: z
  //   .string()
  //   .max(15, "Maximum 15 digits allowed")
  //   .regex(/^\d*$/, "Only numbers are allowed")
  //   .optional(),
  mobile: z
    .string()
    .max(16, "Maximum 15 digits allowed")
    .regex(/^\+[1-9]\d{1,14}$/, "Please enter a valid mobile number")
    .optional()
    .or(z.literal("")),

  whatsapp: z
    .string()
    .max(16, "Maximum 15 digits allowed")
    .regex(/^\+[1-9]\d{1,14}$/, "Please enter a valid WhatsApp number")
    .optional()
    .or(z.literal("")),
  country: z.string().optional(),
  interests: z.array(z.string()),

  requirements: z
    .string()
    .max(2000, "Maximum 2000 characters allowed")
    .optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

// -------------------- OPTIONS --------------------

const interests = [
  "eCommerce",
  "AI Solutions",
  "ERP / CRM Implementation",
  "Web Development",
  "Mobile App Development",
  "Custom Software",
  "SEO & Digital Marketing",
  "IT Consultancy",
  "Staff Augmentation",
  "Project Outsourcing",
  "Technology Partnership",
  "Other",
];

const countryOptions: CountryOption[] = countryList().getData();

// -------------------- COMPONENT --------------------

export default function EnquiryForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      companyName: "",
      designation: "",
      mobile: "+91",
      whatsapp: "+91",
      country: "",
      interests: [],
      requirements: "",
    },
  });
const [phoneInputKey, setPhoneInputKey] = useState(0);
  const selectedInterests = watch("interests") || [];
  const requirements = watch("requirements") || "";

  const enquiryMutation = useMutation({
    mutationFn: submitEnquiry,
  });

  // -------------------- STYLES --------------------

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-[15px] min-[800px]:text-[18px] text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-500/10";

  const labelClass =
    "mb-1.5 block text-[15px] min-[800px]:text-[18px] font-semibold tracking-wide text-slate-700";

  // -------------------- PHONE HANDLER --------------------

  // const handleNumberChange = (
  //   value: string,
  //   field: "mobile" | "whatsapp"
  // ) => {
  //   const digits = value.replace(/\D/g, "").slice(0, 15);

  //   setValue(field, digits, {
  //     shouldValidate: true,
  //     shouldDirty: true,
  //   });
  // };

  const getValidPhoneNumber = (value?: string) => {
    if (!value) return "";

    const digits = value.replace(/\D/g, "");
    const dialCode = value.match(/^\+\d+/)?.[0] || "";

    const phoneDigits = digits.length - dialCode.replace(/\D/g, "").length;

    return phoneDigits > 0 ? value : "";
  };

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      const payload = {
        fullName: data.fullName.trim(),
        businessEmail: data.email.trim(),
        companyName: data.companyName?.trim() || "",
        designation: data.designation?.trim() || "",
        mobile: getValidPhoneNumber(data.mobile),
        whatsapp: getValidPhoneNumber(data.whatsapp),
        country: data.country || "",
        areaOfInterest: data.interests || [],
        requirements: data.requirements?.trim() || "",
      };

      const response = await enquiryMutation.mutateAsync(payload);

      toast.success(
        response?.message || "Enquiry submitted successfully!",
        {
          description: "Thank you for contacting Parkhya Solutions.",
          duration: 3000,
        }
      );

      // Reset form after successful submission
      reset();

      setPhoneInputKey((prev) => prev + 1);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error: any) {
      console.error("Enquiry Submission Error:", error);

      const errorMessage =
        error?.data?.message ||
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong. Please try again.";

      toast.error(errorMessage, {
        duration: 3000,
      });
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-3 py-2 sm:px-6 lg:px-8">

      {/* Background Decoration */}


      {/* Main Layout */}

      <div className="relative mx-auto max-w-5xl">

        {/* <div className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.09)]"> */}
        <div className="overflow-hidden rounded-[26px] bg-white ">


          <section className="min-w-0 px-5 pb-3 pt-8 sm:px-10 sm:pt-12 lg:px-6 lg:pt-6">

            {/* ================= BRAND HEADER ================= */}

            <div className=" flex flex-col items-center justify-center text-center">

              <Image
                src="/assets/Ps-logo.png"
                alt="Parkhya Solutions"
                width={280}
                height={130}
                priority
                className="h-auto w-56 object-contain sm:w-64"
              />

              <p className="mt-4 text-[15px] min-[800px]:text-[18px] font-bold uppercase tracking-[0.22em] text-slate-600">
                Business Enquiry
              </p>
              {/* <p className="text-sm leading-6 text-slate-500">
                Tell us about your business requirements.
              </p> */}

            </div>

            {/* ================= FORM HEADING ================= */}

            {/* <div className="mb-9 flex flex-col justify-between gap-4 border-b border-slate-100 pb-7 sm:flex-row sm:items-center">

              <div>
                <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Get in touch
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                  Business Enquiry
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Share your details and let's start a conversation.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-xl border border-emerald-100 bg-emerald-50/80 px-3 py-2.5 sm:self-center">
                <FaShieldAlt className="text-emerald-700" size={13} />
                <span className="text-[11px] font-semibold text-emerald-800">
                  Secure Form
                </span>
              </div>

            </div> */}

            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >

              {/* ================= SECTION 01 ================= */}

              <section className="mb-2">

                <div className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  {/* Section Heading */}
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#092b2b] text-xs font-bold text-emerald-300">
                      01
                    </span>

                    <div>
                      <h2 className="text-[15px] min-[800px]:text-[17px] font-bold text-slate-900">
                        Contact Information
                      </h2>


                    </div>
                  </div>

                  {/* Visitor ID */}

                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">

                  {/* Full Name */}

                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaUser
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={13}
                      />

                      <input
                        id="fullName"
                        {...register("fullName")}
                        // placeholder="Enter your full name"
                        aria-invalid={!!errors.fullName}
                        className={`${inputClass} pl-11 ${errors.fullName ? "border-red-400" : ""
                          }`}
                      />
                    </div>

                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaEnvelope
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={13}
                      />

                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        // placeholder="name@company.com"
                        aria-invalid={!!errors.email}
                        className={`${inputClass} pl-11 ${errors.email ? "border-red-400" : ""
                          }`}
                      />
                    </div>

                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}

                  <div>
                    <label htmlFor="companyName" className={labelClass}>
                      Company Name
                    </label>

                    <div className="relative">
                      <FaBuilding
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={13}
                      />

                      <input
                        id="companyName"
                        {...register("companyName")}
                        // placeholder="Your company name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Designation */}

                  <div>
                    <label htmlFor="designation" className={labelClass}>
                      Designation
                    </label>

                    <div className="relative">
                      <FaBriefcase
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={13}
                      />

                      <input
                        id="designation"
                        {...register("designation")}
                        // placeholder="e.g. Founder, Manager"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Mobile */}

                  {/* <div>
                    <label htmlFor="mobile" className={labelClass}>
                      Mobile / Phone
                    </label>

                    <div className="relative">
                      <FaPhoneAlt
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={13}
                      />

                      <input
                        id="mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={15}
                        {...register("mobile")}
                        onChange={(event) =>
                          handleNumberChange(event.target.value, "mobile")
                        }
                        placeholder="Enter mobile number"
                        className={`${inputClass} pl-11 ${errors.mobile ? "border-red-400" : ""
                          }`}
                      />
                    </div>

                    {errors.mobile && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.mobile.message}
                      </p>
                    )}

                    <p className="mt-1.5 text-[11px] text-slate-400">
                      Maximum 15 digits
                    </p>
                  </div> */}
                  {/* Mobile */}

                  {/* Mobile */}

                  <div>
                    <label htmlFor="mobile" className={labelClass}>
                      Mobile / Phone
                    </label>

                    <div
                      className={`rounded-xl border bg-slate-50/70 pr-3 transition-all duration-200 focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10 ${errors.mobile ? "border-red-400" : "border-slate-200"
                        }`}
                    >
                      <Controller
                        name="mobile"
                        control={control}
                        render={({ field }) => (
                          <PhoneInput
                          key={`mobile-${phoneInputKey}`}
                            defaultCountry="in"
                            value={field.value || "+91"}
                            onChange={field.onChange}
                            inputProps={{
                              id: "mobile",
                              name: field.name,
                              placeholder: "Enter mobile number",
                              onBlur: field.onBlur,
                            }}
                          />
                        )}
                      />
                    </div>

                    {errors.mobile && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>
                  {/* WhatsApp */}

                  {/* <div>
                    <label htmlFor="whatsapp" className={labelClass}>
                      WhatsApp
                    </label>

                    <div className="relative">
                      <FaWhatsapp
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={15}
                      />

                      <input
                        id="whatsapp"
                        type="tel"
                        inputMode="numeric"
                        maxLength={15}
                        {...register("whatsapp")}
                        onChange={(event) =>
                          handleNumberChange(event.target.value, "whatsapp")
                        }
                        placeholder="Enter WhatsApp number"
                        className={`${inputClass} pl-11 ${errors.whatsapp ? "border-red-400" : ""
                          }`}
                      />
                    </div>

                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.whatsapp.message}
                      </p>
                    )}

                    <p className="mt-1.5 text-[11px] text-slate-400">
                      Maximum 15 digits
                    </p>
                  </div> */}

                  <div>
                    <label htmlFor="whatsapp" className={labelClass}>
                      WhatsApp
                    </label>

                    <div
                      className={`rounded-xl border bg-slate-50/70 pr-3 transition-all duration-200 focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10 ${errors.whatsapp ? "border-red-400" : "border-slate-200"
                        }`}
                    >
                      <Controller
                        name="whatsapp"
                        control={control}
                        render={({ field }) => (
                          <PhoneInput
                           key={`whatsapp-${phoneInputKey}`}
                            defaultCountry="in"
                              value={field.value || "+91"}
                            onChange={field.onChange}
                            inputProps={{
                              id: "whatsapp",
                              name: field.name,
                              placeholder: "Enter WhatsApp number",
                              onBlur: field.onBlur,
                            }}
                          />
                        )}
                      />
                    </div>

                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.whatsapp.message}
                      </p>
                    )}
                  </div>

                  {/* Country */}

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Country
                    </label>

                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <Select
                          options={countryOptions}
                          value={
                            countryOptions.find(
                              (option: CountryOption) => option.label === field.value
                            ) || null
                          }
                          onChange={(option: CountryOption | null) =>
                            field.onChange(option?.label || "")
                          }
                          onBlur={field.onBlur}
                          isClearable
                          isSearchable
                          // placeholder="Search and select your country..."
                          noOptionsMessage={() => "No country found"}
                          menuPortalTarget={
                            typeof document !== "undefined"
                              ? document.body
                              : undefined
                          }
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              minHeight: "50px",
                              borderRadius: "12px",
                              borderColor: state.isFocused
                                ? "#059669"
                                : "#e2e8f0",
                              backgroundColor: "#f8fafc",
                              boxShadow: state.isFocused
                                ? "0 0 0 4px rgba(16,185,129,0.10)"
                                : "none",
                              "&:hover": {
                                borderColor: "#059669",
                              },
                            }),
                            menu: (base) => ({
                              ...base,
                              zIndex: 9999,
                            }),
                            menuPortal: (base) => ({
                              ...base,
                              zIndex: 9999,
                            }),
                            option: (base, state) => ({
                              ...base,
                              fontSize: "13px",
                              padding: "11px 14px",
                              backgroundColor: state.isSelected
                                ? "#047857"
                                : state.isFocused
                                  ? "#ecfdf5"
                                  : "white",
                              color: state.isSelected
                                ? "white"
                                : "#334155",
                              cursor: "pointer",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#94a3b8",
                              fontSize: "13px",
                            }),
                            singleValue: (base) => ({
                              ...base,
                              color: "#334155",
                              fontSize: "13px",
                            }),
                          }}
                        />
                      )}
                    />
                  </div>

                </div>
              </section>

              {/* Divider */}

              {/* <div className="border-t border-slate-100" /> */}

              {/* ================= SECTION 02 ================= */}

              <section className="mb-2">

                <div className="mb-2 flex items-center gap-3">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#092b2b] text-xs font-bold text-emerald-300">
                    02
                  </span>

                  <div>
                    <h2 className="text-[15px] min-[800px]:text-[17px] font-bold text-slate-900">
                      Area of Interest
                    </h2>


                  </div>

                </div>

                <div className="grid grid-cols-1 gap-3 min-[450px]:grid-cols-2 lg:grid-cols-4">

                  {interests.map((interest) => {
                    const isSelected =
                      selectedInterests.includes(interest);

                    return (
                      <label
                        key={interest}
                        className={`group flex min-h-[24px] cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all duration-200 ${isSelected
                          ? "border-emerald-600 bg-emerald-50 shadow-[0_3px_12px_rgba(16,185,129,0.08)]"
                          : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50"
                          }`}
                      >
                        <input
                          type="checkbox"
                          value={interest}
                          {...register("interests")}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-emerald-700"
                        />

                        <span
                          className={`flex-1 text-[15px] min-[800px]:text-[18px] font-medium leading-5 ${isSelected
                            ? "text-emerald-900"
                            : "text-slate-600"
                            }`}
                        >
                          {interest}
                        </span>

                        {isSelected && (
                          <FaCheckCircle
                            className="shrink-0 text-emerald-600"
                            size={14}
                          />
                        )}
                      </label>
                    );
                  })}

                </div>

                {selectedInterests.length > 0 && (
                  <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <FaCheckCircle size={13} />

                    {selectedInterests.length} service
                    {selectedInterests.length > 1 ? "s" : ""} selected
                  </p>
                )}

              </section>

              {/* Divider */}

              {/* <div className="border-t border-slate-100" /> */}

              {/* ================= SECTION 03 ================= */}

              <section className="mb-2">

                <div className="mb-2 flex items-center gap-3">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#092b2b] text-xs font-bold text-emerald-300">
                    03
                  </span>

                  <div>
                    <h2 className="text-[15px] min-[800px]:text-[17px] font-bold text-slate-900">
                      Your Requirements
                    </h2>


                  </div>

                </div>

                <textarea
                  {...register("requirements")}
                  rows={2}
                  maxLength={1000}
                  // placeholder="Describe your business requirements, project goals, expected features or challenges..."
                  className={`${inputClass} min-h-[100px] resize-y leading-7`}
                />

                {/* <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-400">
                    More details help us understand your needs.
                  </p>

                  <p className="shrink-0 text-xs font-semibold tabular-nums text-slate-500">
                    {requirements.length}/1000
                  </p>
                </div> */}

                {errors.requirements && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.requirements.message}
                  </p>
                )}

              </section>

              {/* ================= SUBMIT ================= */}

              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-2 sm:p-3">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-start gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <FaShieldAlt size={15} />
                    </div>

                    <div>
                      <p className="text-[15px] min-[800px]:text-[18px] font-bold text-slate-800">
                        Your information is secure
                      </p>

                      <p className="mt-1 max-w-xs text-[14px] leading-5 text-slate-500">
                        We respect your privacy and use your details
                        only for business communication.
                      </p>
                    </div>

                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || enquiryMutation.isPending}
                    className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#da3036f0] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(8,116,90,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#da3036f0] hover:shadow-[0_12px_24px_rgba(8,116,90,0.25)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[190px]"
                  >
                    {isSubmitting || enquiryMutation.isPending ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <FaPaperPlane
                          size={13}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        />
                      </>
                    )}
                  </button>

                </div>

              </div>

            </form>

            {/* ================= FORM FOOTER ================= */}

            <div className="mt-4 flex flex-col items-center justify-center gap-3 border-t border-slate-100 pt-2 text-center sm:flex-row sm:text-left">

              <p className="text-[15px] min-[800px]:text-[18px] text-slate-400">
                © 2026 Parkhya Solutions. All rights reserved.
              </p>

              {/* <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                <FaRegClock className="text-emerald-600" />
                We look forward to connecting with you.
              </div> */}

            </div>

          </section>
        </div>

        {/* Bottom Brand Note */}

        {/* <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-[11px] font-medium tracking-wide text-slate-400">
          <FaGlobe size={11} />
          Technology • Innovation • Digital Transformation
        </div> */}

      </div>
    </main>
  );
}
