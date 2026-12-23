import { FORM_ENDPOINT } from '@/config';

// People need more than this to fill in a form; bots submit almost immediately.
const MIN_FILL_MS = 3000;

// Sends a form to the organization's mailbox through FormSubmit (formsubmit.co).
// Throws unless FormSubmit confirms it accepted the message, so callers never show
// a false success. `honeypot` is the value of the hidden field that only bots fill in,
// and `openedAt` is when the form was first shown (Date.now()).
export async function sendForm(subject, fields, { honeypot = '', openedAt = 0 } = {}) {
  if (honeypot || Date.now() - openedAt < MIN_FILL_MS) throw new Error('Form blocked as spam');
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
  });
  if (!res.ok) throw new Error(`Form send failed: ${res.status}`);
  // FormSubmit can answer 200 with success "false", e.g. when the form is not activated
  const result = await res.json();
  if (String(result.success) !== 'true') throw new Error(`Form send rejected: ${result.message}`);
  return result;
}
