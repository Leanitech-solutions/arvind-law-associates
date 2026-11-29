"use client";

import { useState } from "react";
import { submitToWeb3Forms, validateContactForm } from "../lib/web3forms";
import Toast, { useToast } from "./Toast";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState({});
  const { toast, showToast, dismissToast } = useToast();

  function clearFieldError(field) {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const validationErrors = validateContactForm(
      Object.fromEntries(formData.entries()),
      { requirePhone: true, requireCategory: true }
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      const msg = "Please fix the highlighted fields before submitting.";
      setFeedback(msg);
      showToast("error", msg);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    const result = await submitToWeb3Forms(
      formData,
      "New Consultation Request - Arvind Law Associates"
    );

    if (result.success) {
      setStatus("success");
      setFeedback(result.message);
      showToast("success", result.message);
      form.reset();
    } else {
      setStatus("error");
      setFeedback(result.message);
      showToast("error", result.message);
    }
  }

  const inputClass = (field) =>
    `w-full bg-surface text-on-surface p-4 rounded border ${
      errors[field]
        ? "border-error focus:border-error"
        : "border-outline-variant/50 focus:border-tertiary-fixed-dim"
    } outline-none transition-colors placeholder:text-on-surface-variant/70`;

  return (
    <>
      <Toast toast={toast} onClose={dismissToast} />
      <form
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div className="md:col-span-1">
          <input
            className={inputClass("name")}
            type="text"
            name="name"
            placeholder="Full Name"
            aria-invalid={Boolean(errors.name)}
            onChange={() => clearFieldError("name")}
            required
          />
          {errors.name && (
            <p className="text-error text-xs mt-1.5 font-body-md">{errors.name}</p>
          )}
        </div>
        <div className="md:col-span-1">
          <input
            className={inputClass("phone")}
            type="tel"
            name="phone"
            placeholder="Phone Number"
            aria-invalid={Boolean(errors.phone)}
            onChange={() => clearFieldError("phone")}
            required
          />
          {errors.phone && (
            <p className="text-error text-xs mt-1.5 font-body-md">{errors.phone}</p>
          )}
        </div>
        <div className="md:col-span-1">
          <input
            className={inputClass("email")}
            type="email"
            name="email"
            placeholder="Email Address"
            aria-invalid={Boolean(errors.email)}
            onChange={() => clearFieldError("email")}
            required
          />
          {errors.email && (
            <p className="text-error text-xs mt-1.5 font-body-md">{errors.email}</p>
          )}
        </div>
        <div className="md:col-span-1">
          <select
            className={`${inputClass("category")} appearance-none`}
            name="category"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.category)}
            onChange={() => clearFieldError("category")}
          >
            <option disabled value="">
              Case Category...
            </option>
            <option value="civil">Civil Litigation</option>
            <option value="criminal">Criminal Defense</option>
            <option value="corporate">Corporate & Commercial Law</option>
            <option value="family">Family & Matrimonial</option>
            <option value="property">Property & Real Estate</option>
            <option value="other">Other Matter</option>
          </select>
          {errors.category && (
            <p className="text-error text-xs mt-1.5 font-body-md">{errors.category}</p>
          )}
        </div>
        <div className="md:col-span-2">
          <textarea
            className={`${inputClass("message")} min-h-[180px] resize-none`}
            name="message"
            placeholder="Brief Description of Matter..."
            aria-invalid={Boolean(errors.message)}
            onChange={() => clearFieldError("message")}
            required
          ></textarea>
          {errors.message && (
            <p className="text-error text-xs mt-1.5 font-body-md">{errors.message}</p>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`md:col-span-2 p-4 rounded border text-sm font-body-md ${
              status === "success"
                ? "bg-primary/5 border-primary/20 text-primary"
                : "bg-error/10 border-error/30 text-error"
            }`}
          >
            {feedback}
          </div>
        )}

        <div className="md:col-span-2 mt-2">
          <button
            className="bg-primary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded hover:bg-surface-container-highest hover:text-primary transition-colors uppercase tracking-widest flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Submitting..." : "Submit Request"}{" "}
            <span className="material-symbols-outlined text-[16px]">
              arrow_outward
            </span>
          </button>
          <p className="font-label-caps text-label-caps text-on-surface-variant/70 mt-6 text-sm">
            All information submitted is strictly confidential and protected by
            attorney-client privilege.
          </p>
        </div>
      </form>
    </>
  );
}
