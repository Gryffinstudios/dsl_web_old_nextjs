// Shared by the enquiry forms (client) and /api/enquiry (server).

export const districts = [
  "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota",
  "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale", "Matara",
  "Monaragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya",
];

export const productInterests = [
  "Auto parts – all vehicles",
  "Motorbike parts",
  "Tyres",
  "Automotive batteries",
  "Industrial batteries",
  "Power & hand tools",
  "Agricultural implements",
  "Renewable energy",
  "Other",
];

export const businessTypes = ["Auto Parts", "Industrial", "Industrial Battery", "Baby Apparel & Toys", "Other"];

export type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "radio" | "url" | "checkbox";
export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  half?: boolean;
  autoComplete?: string;
};

export const forms = {
  contact: {
    title: "Send us a message",
    submit: "Send message",
    fields: [
      { name: "name", label: "Your name", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "email", label: "Your email", type: "email", required: true, half: true, autoComplete: "email" },
      { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  dealer: {
    title: "Find a dealer near you",
    submit: "Find my dealer",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, half: true, autoComplete: "given-name" },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true, autoComplete: "family-name" },
      { name: "phone", label: "Contact number", type: "tel", required: true, half: true, autoComplete: "tel" },
      { name: "email", label: "Email address", type: "email", half: true, autoComplete: "email" },
      { name: "district", label: "Your district", type: "select", required: true, options: districts, half: true },
      { name: "product", label: "Product category", type: "select", required: true, options: productInterests, half: true },
      { name: "message", label: "What are you looking for?", type: "textarea" },
    ],
  },
  dealership: {
    title: "Tell us about your business",
    submit: "Send dealer enquiry",
    fields: [
      { name: "businessName", label: "Registered business name", type: "text", required: true, autoComplete: "organization" },
      { name: "businessType", label: "Business type", type: "radio", required: true, options: businessTypes },
      { name: "businessTypeOther", label: "If you selected “Other”, please specify your business type", type: "text" },
      { name: "district", label: "Business district", type: "select", required: true, options: districts, half: true },
      { name: "city", label: "Business city", type: "text", required: true, half: true, autoComplete: "address-level2" },
      { name: "address", label: "Registered business address", type: "text", required: true, autoComplete: "street-address" },
      { name: "contactPerson", label: "Contact person", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "email", label: "Email address", type: "email", required: true, half: true, autoComplete: "email" },
      { name: "mobile", label: "Mobile number", type: "tel", required: true, half: true, autoComplete: "tel" },
      { name: "landline", label: "Landline number (optional)", type: "tel", half: true },
      { name: "profileLink", label: "Business profile link (optional)", type: "url", placeholder: "https://" },
      { name: "enquiry", label: "Business enquiry", type: "textarea", placeholder: "Add the details of your enquiry" },
      { name: "consent", label: "I agree to be contacted about my dealer enquiry.", type: "checkbox", required: true },
    ],
  },
} satisfies Record<string, { title: string; submit: string; fields: Field[] }>;

export type FormKind = keyof typeof forms;

export function validate(kind: FormKind, data: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const clean: Record<string, string> = {};
  for (const f of forms[kind].fields as Field[]) {
    const raw = data[f.name];
    const v = typeof raw === "string" ? raw.trim().slice(0, f.type === "textarea" ? 5000 : 300) : raw === true ? "yes" : "";
    if (f.required && !v) errors[f.name] = "This field is required.";
    else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "Enter a valid email address.";
    else if (v && f.type === "tel" && !/^[+\d][\d\s()-]{6,}$/.test(v)) errors[f.name] = "Enter a valid phone number.";
    else if (v && f.options && !f.options.includes(v)) errors[f.name] = "Choose one of the options.";
    if (v) clean[f.name] = v;
  }
  return { errors, clean };
}
