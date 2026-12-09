// Turns a project enquiry into ready-to-send email and WhatsApp links. Pure functions, no DOM.

const EMAIL = "info@technosolutions.sy";
const WHATSAPP = "963949612992";

/** Plain-text body shared by every channel. Empty optional fields are left out. */
export function formatEnquiry({ name, company, email, phone, interest, message }) {
  const details = [
    `Name: ${name}`,
    company && `Company: ${company}`,
    email && `Email: ${email}`,
    phone && `Phone: ${phone}`,
    interest && `Interested in: ${interest}`,
  ].filter(Boolean);
  return `${details.join("\n")}\n\n${message}`.trim();
}

export function mailtoHref(enquiry) {
  const subject = `Project enquiry${enquiry.interest ? ` · ${enquiry.interest}` : ""} — ${enquiry.name}`;
  const params = new URLSearchParams({ subject, body: formatEnquiry(enquiry) });
  return `mailto:${EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}

export function whatsappHref(enquiry) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(formatEnquiry(enquiry))}`;
}
