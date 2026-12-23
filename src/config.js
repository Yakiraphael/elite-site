// Where the management system (Base44) lives. Change here if the address changes.
// While false, the site shows no way into the system: the login buttons are hidden and
// the pricing buttons lead to the contact form. Set to true when the system opens.
export const SYSTEM_OPEN = false;

export const SYSTEM_URL = import.meta.env.VITE_SYSTEM_URL || 'https://elite-israel.base44.app';
// Internal only: FormSubmit delivers form submissions to this inbox. Not shown on the pages,
// but visible in the code. The activation email for this inbox contains an alias that can
// replace the address here.
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/yakir.jesta@gmail.com';

// Address shown to the public across the site (forwards to the association's inbox).
export const PUBLIC_EMAIL = 'info@elite-cic.com';

// WhatsApp Business short link: opens the chat without the phone number in the address.
export const WHATSAPP_URL = 'https://wa.me/message/3ORNORL7LRGXA1';
