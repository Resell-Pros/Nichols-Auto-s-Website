type Slot = { starts_at: string; local_date: string };
type Turnstile = {
  render: (target: string, options: { sitekey: string; action: string; size: string }) => string;
  getResponse: (widget: string) => string | undefined;
  reset: (widget: string) => void;
};

const form = document.querySelector<HTMLFormElement>('#booking-form')!;
const fields = document.querySelector<HTMLFieldSetElement>('#booking-fields')!;
const statusMessage = document.querySelector<HTMLParagraphElement>('#booking-status')!;
const retry = document.querySelector<HTMLButtonElement>('#booking-retry')!;
const date = form.elements.namedItem('day') as HTMLSelectElement;
const time = form.elements.namedItem('starts_at') as HTMLSelectElement;
const service = form.elements.namedItem('service_type') as HTMLSelectElement;
const phone = form.elements.namedItem('phone') as HTMLInputElement;
const details = form.elements.namedItem('reason') as HTMLTextAreaElement;
const other = document.querySelector<HTMLElement>('#booking-other')!;
const zone = 'America/Denver';
const dateFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'long', day: 'numeric', timeZone: zone });
const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: zone });
const visitFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'short', timeZone: zone });
let available: Slot[] = [];
let turnstile: Turnstile | undefined;
let widget: string | undefined;
let pending: { payload: string; id: string } | undefined;

function showStatus(message: string, focus = false) {
  statusMessage.textContent = message;
  if (focus) statusMessage.focus();
}

function showTimes() {
  time.replaceChildren(new Option('Select a time', ''));
  for (const slot of available.filter(slot => slot.local_date.slice(0, 10) === date.value)) {
    time.add(new Option(timeFormat.format(new Date(slot.starts_at)), slot.starts_at));
  }
  time.disabled = time.options.length === 1;
}

async function loadChallenge(siteKey: string) {
  if (widget !== undefined) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); reject(new Error('Challenge unavailable')); };
    document.head.append(script);
  });
  turnstile = (window as Window & { turnstile?: Turnstile }).turnstile;
  if (!turnstile) throw new Error('Challenge unavailable');
  widget = turnstile.render('#booking-challenge', { sitekey: siteKey, action: 'nichols_booking', size: 'flexible' });
}

async function refresh(message = '') {
  fields.disabled = true;
  retry.hidden = true;
  retry.disabled = true;
  showStatus(message || 'Checking appointment availability…');
  try {
    const response = await fetch(form.dataset.endpoint!, { credentials: 'omit', signal: AbortSignal.timeout(12000) });
    const result = await response.json();
    if (!response.ok || !result.ok || !Array.isArray(result.slots)) throw new Error('Availability unavailable');
    available = result.slots;
    const days = new Set<string>();
    date.replaceChildren(new Option('Select a date', ''));
    for (const slot of available) {
      const day = slot.local_date.slice(0, 10);
      if (days.has(day)) continue;
      date.add(new Option(dateFormat.format(new Date(slot.starts_at)), day));
      days.add(day);
    }
    showTimes();
    if (days.size === 0) {
      showStatus('There are no online appointments available right now. Call the shop for help finding a time.');
      retry.hidden = false;
      return;
    }
    await loadChallenge(result.site_key);
    fields.disabled = false;
    showStatus(message);
  } catch {
    showStatus('Online booking is temporarily unavailable. Please try again or call the shop.');
    retry.hidden = false;
  } finally {
    retry.disabled = false;
  }
}

date.addEventListener('change', showTimes);
service.addEventListener('change', () => {
  const visible = service.value === 'Other';
  other.hidden = !visible;
  details.disabled = !visible;
  details.required = visible;
});
phone.addEventListener('input', () => phone.setCustomValidity(''));
retry.addEventListener('click', () => { void refresh(); });

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (fields.disabled) return;
  const digits = phone.value.replace(/\D/g, '');
  if (!/^1?\d{10}$/.test(digits)) {
    phone.setCustomValidity('Enter a 10-digit phone number.');
    phone.reportValidity();
    return;
  }
  const token = widget === undefined ? undefined : turnstile?.getResponse(widget);
  if (!token) {
    showStatus('Complete the verification before booking.', true);
    return;
  }
  const data = new FormData(form);
  data.delete('day');
  const booking = Object.fromEntries(data);
  const payload = JSON.stringify(booking);
  if (pending?.payload !== payload) pending = { payload, id: crypto.randomUUID() };
  const submittedAt = time.value;
  fields.disabled = true;
  showStatus('Booking your appointment…');
  try {
    const response = await fetch(form.dataset.endpoint!, {
      method: 'POST', credentials: 'omit', signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...booking, request_id: pending.id, turnstile_token: token }),
    });
    const result = await response.json();
    if (response.status === 409 && result.error === 'slot_taken') {
      pending = undefined;
      if (widget !== undefined) turnstile?.reset(widget);
      await refresh('That time is no longer available. Choose another time.');
      statusMessage.focus();
      return;
    }
    if (!response.ok || !result.ok) {
      const message = result.error === 'invalid_appointment' ? 'Check your contact and appointment details and try again.'
        : result.error === 'challenge_failed' ? 'Please complete the verification again.'
        : 'We couldn’t confirm your booking. Try again or call the shop.';
      throw new Error(message);
    }
    fields.hidden = true;
    showStatus(`Your appointment is booked for ${visitFormat.format(new Date(submittedAt))} Mountain time at Nichols Auto Repair in Wheat Ridge.`, true);
  } catch (error) {
    fields.disabled = false;
    if (widget !== undefined) turnstile?.reset(widget);
    showStatus(error instanceof Error && error.name === 'Error' ? error.message : 'We couldn’t confirm your booking. Try again or call the shop.', true);
  }
});
void refresh();
