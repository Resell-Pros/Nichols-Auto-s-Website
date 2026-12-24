import { emailFeedback, formatBookingPhone } from './booking-contact';
import { verification } from './verification';

const form = document.querySelector<HTMLFormElement>('#contact-form')!;
const endpoint = form.dataset.endpoint!;
const status = form.querySelector<HTMLElement>('#form-status')!;
const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea');
let challenge: Awaited<ReturnType<typeof verification>>;
let pending: { payload: string; id: string } | undefined;

function show(message: string) {
  status.textContent = message;
  status.focus();
}

for (const field of fields) {
  field.addEventListener('input', () => field.setCustomValidity(''));
  field.addEventListener('blur', () => {
    const error = field.name === 'phone' ? formatBookingPhone(field as HTMLInputElement)
      : field.name === 'email' ? emailFeedback(field.value)
      : field.required && !field.value.trim() ? 'Please fill out this field.' : '';
    field.setCustomValidity(error);
    if (error && field.value) field.reportValidity();
  });
}

async function setup() {
  try {
    const response = await fetch(endpoint, { credentials: 'omit', signal: AbortSignal.timeout(10000) });
    const config = await response.json();
    if (!response.ok || !config.ok || !config.site_key) throw new Error();
    challenge = await verification(config.site_key, '#contact-challenge', 'nichols_contact');
    submit.disabled = false;
  } catch {
    status.textContent = 'The form is unavailable right now. Please call us or email the shop directly.';
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled || !challenge) return;
  const { turnstile, widget } = challenge;
  const token = turnstile.getResponse(widget);
  if (!token) return show('Please complete the verification before sending.');
  const values = Object.fromEntries(new FormData(form));
  const payload = JSON.stringify(values);
  if (pending?.payload !== payload) pending = { payload, id: crypto.randomUUID() };
  submit.disabled = true;
  fields.forEach(field => field.disabled = true);
  status.textContent = 'Sending your message…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, request_id: pending.id, turnstile_token: token }),
      signal: AbortSignal.timeout(30000),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error();
    form.reset();
    pending = undefined;
    form.querySelector<HTMLElement>('#contact-challenge')!.hidden = true;
    submit.textContent = 'Message sent';
    show(result.email_sent
      ? 'Thanks! Your message was sent to the shop. Check your inbox for a receipt.'
      : 'Your message was sent to the shop. We couldn’t send your receipt. There’s no need to submit again.');
  } catch {
    fields.forEach(field => field.disabled = false);
    submit.disabled = false;
    turnstile.reset(widget);
    show('We couldn’t confirm delivery. Check your details and try again, or call the shop.');
  }
});

void setup();
