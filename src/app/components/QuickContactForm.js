"use client";

import { useState } from "react";
import { submitToWeb3Forms, validateContactForm } from "../lib/web3forms";
import Toast, { useToast } from "./Toast";

export default function QuickContactForm() {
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
      { requirePhone: false, requireCategory: false }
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
      "New Inquiry - Arvind Law Associates"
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
    `w-full bg-on-primary/5 text-on-primary placeholder:text-on-primary/50 p-4 rounded border ${
      errors[field]
        ? "border-error focus:border-error"
        : "border-on-primary/10 focus:border-tertiary-fixed-dim"
    } outline-none transition-colors`;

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
            placeholder="Your Name"
            aria-invalid={Boolean(errors.name)}
            onChange={() => clearFieldError("name")}
            required
          />
          {errors.name && (
            <p className="text-error-container text-xs mt-1.5 font-body-md">
              {errors.name}
            </p>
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
            <p className="text-error-container text-xs mt-1.5 font-body-md">
              {errors.email}
            </p>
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
          />
          {errors.phone && (
            <p className="text-error-container text-xs mt-1.5 font-body-md">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="md:col-span-1">
          <input
            className={inputClass("subject")}
            type="text"
            name="subject"
            placeholder="Subject"
          />
        </div>
        <div className="md:col-span-2">
          <textarea
            className={`${inputClass("message")} min-h-[150px] resize-none`}
            name="message"
            placeholder="Message"
            id="message"
            aria-invalid={Boolean(errors.message)}
            onChange={() => clearFieldError("message")}
            required
          />
          {errors.message && (
            <p className="text-error-container text-xs mt-1.5 font-body-md">
              {errors.message}
            </p>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`md:col-span-2 p-4 rounded border text-sm font-body-md ${
              status === "success"
                ? "bg-tertiary-fixed-dim/15 border-tertiary-fixed-dim/40 text-tertiary-fixed"
                : "bg-error/20 border-error/40 text-error-container"
            }`}
          >
            {feedback}
          </div>
        )}

        <div className="md:col-span-2 mt-2">
          <button
            className="w-full bg-tertiary-fixed-dim text-on-primary font-label-caps text-label-caps px-8 py-4 rounded hover:bg-tertiary-fixed-dim/90 transition-colors uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message"}{" "}
            <span className="material-symbols-outlined text-[16px]">send</span>
          </button>
        </div>
      </form>
    </>
  );
}
