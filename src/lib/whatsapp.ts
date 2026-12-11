export const MYRA_WHATSAPP_NUMBER = "919391338388";
export const MYRA_WHATSAPP_DISPLAY = "+91 93913 38388";
export const MYRA_WHATSAPP_BASE_URL = `https://wa.me/${MYRA_WHATSAPP_NUMBER}`;

export interface WhatsAppEnquiryPayload {
  studentName: string;
  mobileNumber: string;
  email: string;
  interestedCollege: string;
  interestedCourse: string;
  message: string;
}

export function buildMyraWhatsAppMessage(
  payload: WhatsAppEnquiryPayload
): string {
  const lines = [
    "Hello MYRA Educational Services,",
    "",
    "I am interested in getting admission guidance.",
    "",
    `Student Name: ${payload.studentName}`,
    `Mobile Number: ${payload.mobileNumber}`,
    `Email: ${payload.email}`,
    `Interested College: ${payload.interestedCollege}`,
    `Interested Course: ${payload.interestedCourse}`,
    `Message: ${payload.message}`,
    "",
    "Please contact me regarding admission guidance.",
    "",
    "Thank you.",
  ];
  return lines.join("\n");
}

export function buildMyraWhatsAppUrl(payload: WhatsAppEnquiryPayload): string {
  const text = buildMyraWhatsAppMessage(payload);
  return `${MYRA_WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
}
