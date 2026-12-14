import { CONTACT_EMAIL } from '@/config';

// Sends a form to the organization's mailbox through FormSubmit (formsubmit.co).
// The first submission sends an activation email to CONTACT_EMAIL; after it is
// confirmed, every submission arrives as an email.
export async function sendForm(subject, fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
  });
  if (!res.ok) throw new Error(`Form send failed: ${res.status}`);
  return res.json();
}
