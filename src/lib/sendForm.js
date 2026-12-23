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
    keepalive: true,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
  });
  if (!res.ok) throw new Error(`Form send failed: ${res.status}`);
  // FormSubmit can answer 200 with success "false", e.g. when the form is not activated
  const result = await res.json();
  if (String(result.success) !== 'true') throw new Error(`Form send rejected: ${result.message}`);
  return result;
}

// FormSubmit can take a minute to answer. Visitors see the thank-you message after
// ackMs unless the send has already failed; the send goes on in the background, and
// if it fails after that, onLateError lets the form show the error after all.
export function sendFormWithQuickAck(subject, fields, options, { ackMs = 2500, onLateError } = {}) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, ackMs);
    sendForm(subject, fields, options)
      .then(() => { clearTimeout(timer); if (!settled) { settled = true; resolve(); } })
      .catch((err) => {
        clearTimeout(timer);
        if (!settled) { settled = true; reject(err); return; }
        console.error(err);
        if (onLateError) onLateError(err);
      });
  });
}
