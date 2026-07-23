export type EstimateRequest = {
  name: string;
  phone: string;
  email: string;
  location: string;
  requestedService: string;
  serviceFrequency: string;
  propertySize: string;
  preferredContact: string;
  preferredEstimateDate: string;
  details: string;
};

export function cleanPhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

export function buildEstimateMessage(request: EstimateRequest, businessName: string) {
  const lines = [
    `Estimate request for ${businessName}`,
    `Name: ${request.name}`,
    `Phone: ${request.phone}`,
    request.email ? `Email: ${request.email}` : "Email: Not provided",
    `Property address or location: ${request.location}`,
    `Service requested: ${request.requestedService}`,
    `One-time or recurring: ${request.serviceFrequency || "Not specified"}`,
    request.propertySize ? `Approximate property size: ${request.propertySize}` : "Approximate property size: Not provided",
    `Preferred contact: ${request.preferredContact}`,
    request.preferredEstimateDate
      ? `Preferred estimate date: ${request.preferredEstimateDate}`
      : "Preferred estimate date: Flexible",
    `Description of work: ${request.details}`
  ];

  return lines.join("\n");
}

export function buildSmsHref(phoneE164: string, message: string) {
  return `sms:${phoneE164}?&body=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(emailAddress: string, subject: string, message: string) {
  return `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
