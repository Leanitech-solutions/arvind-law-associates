const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "49d9dc18-184b-43ce-a5ab-01fbe6144028";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates contact/inquiry form values.
 * Returns an object mapping field names to error messages (empty if valid).
 */
export function validateContactForm(
  values,
  { requirePhone = true, requireCategory = false } = {}
) {
  const errors = {};
  const name = (values.name || "").trim();
  const email = (values.email || "").trim();
  const phone = (values.phone || "").trim();
  const category = (values.category || "").trim();
  const message = (values.message || "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (requirePhone || phone.length > 0) {
    const digits = phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{7,15}$/.test(digits)) {
      errors.phone = "Please enter a valid phone number (7–15 digits).";
    }
  }

  if (requireCategory && !category) {
    errors.category = "Please select a case category.";
  }

  if (message.length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

/**
 * Submits a FormData payload to the Web3Forms API.
 * Returns `{ success: boolean, message: string }`.
 */
export async function submitToWeb3Forms(formData, defaultSubject) {
  const payload = Object.fromEntries(formData.entries());

  if (payload.botcheck) {
    return { success: false, message: "Spam submission rejected." };
  }

  payload.access_key = WEB3FORMS_ACCESS_KEY;
  payload.from_name = "Arvind Law Associates Portal";
  if (!payload.subject) {
    payload.subject = defaultSubject;
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (response.ok && data.success) {
      return {
        success: true,
        message:
          "Thank you. Your inquiry has been received and our team will respond shortly.",
      };
    }

    return {
      success: false,
      message: data.message || "Unable to submit your request. Please try again.",
    };
  } catch {
    return {
      success: false,
      message: "Network error while submitting. Please try again or call us directly.",
    };
  }
}
