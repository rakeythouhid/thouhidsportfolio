import emailjs from '@emailjs/browser';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailConfigStatus {
  configured: boolean;
}

function getEmailConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  return {
    serviceId,
    templateId,
    publicKey,
    configured: Boolean(serviceId && templateId && publicKey),
  };
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const { configured } = getEmailConfig();
  return { configured };
}

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const { serviceId, templateId, publicKey, configured } = getEmailConfig();

  if (!configured || !serviceId || !templateId || !publicKey) {
    throw new Error('EMAILJS_NOT_CONFIGURED');
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
    {
      publicKey,
    }
  );
}
