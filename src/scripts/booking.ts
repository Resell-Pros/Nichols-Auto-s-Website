import { addressFeedback, addressKeys, emailFeedback, formatBookingPhone } from './booking-contact';
import { matchCoupon } from '../data/coupons';
import { shop } from '../data/site';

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
const days = document.querySelector<HTMLElement>('#booking-days')!;
const monthLabel = document.querySelector<HTMLElement>('#booking-month')!;
const previousMonth = document.querySelector<HTMLButtonElement>('#booking-previous-month')!;
const nextMonth = document.querySelector<HTMLButtonElement>('#booking-next-month')!;
const dateStep = document.querySelector<HTMLFieldSetElement>('#booking-date-step')!;
const calendarHelp = document.querySelector('#booking-calendar-help')!;
const phoneOnlyNotice = document.querySelector<HTMLParagraphElement>('#booking-phone-only')!;
const dayStatus = document.querySelector<HTMLParagraphElement>('#booking-day-status')!;
const visit = form.elements.namedItem('visit_type') as HTMLSelectElement;
const time = form.elements.namedItem('starts_at') as HTMLSelectElement;
const serviceGroup = document.querySelector<HTMLFieldSetElement>('#booking-services')!;
const serviceChoices = Array.from(serviceGroup.querySelectorAll<HTMLInputElement>('input'));
const selectedServices = () => serviceChoices.filter(choice => choice.checked).map(choice => choice.value);
const phone = form.elements.namedItem('phone') as HTMLInputElement;
const email = form.elements.namedItem('email') as HTMLInputElement;
const addressGroup = document.querySelector<HTMLFieldSetElement>('#booking-address')!;
const addressError = document.querySelector<HTMLParagraphElement>('#booking-address-error')!;
const addressInput = (key: typeof addressKeys[number]) => form.elements.namedItem(key) as HTMLInputElement;
const details = form.elements.namedItem('reason') as HTMLTextAreaElement;
const notesOptional = document.querySelector<HTMLElement>('#booking-notes-optional')!;
const zone = 'America/Denver';
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: zone });
const visitDateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: zone });
const slotsByDay = new Map<string, Slot[]>();
const otherServiceDays = new Set<string>();
let phoneOnlyDate: string | null = null;
let shownMonth = '';
let firstMonth = '';
let lastMonth = '';
let turnstile: Turnstile | undefined;
let widget: string | undefined;
let availabilityRequest: AbortController | undefined;
let pending: { payload: string; id: string } | undefined;

function showStatus(message: string, focus = false) {
  statusMessage.textContent = message;
  if (focus) statusMessage.focus();
}

function showConfirmation(startsAt: string, endsAt: string, requestId: string, awaitingConfirmation: boolean) {
  const start = new Date(startsAt);
  const end = new Date(endsAt);
  const calendarTime = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const calendarEvent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nichols Auto Repair//Appointments//EN',
    'BEGIN:VEVENT',
    `UID:${requestId}@nichols-auto-repair`,
    `DTSTAMP:${calendarTime(new Date())}`,
    `DTSTART:${calendarTime(start)}`,
    `DTEND:${calendarTime(end)}`,
    awaitingConfirmation ? 'STATUS:TENTATIVE' : 'STATUS:CONFIRMED',
    `SUMMARY:Appointment at ${shop.name}`,
    `LOCATION:${[shop.street, shop.city].join(', ').replaceAll(',', '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  document.querySelector<HTMLTimeElement>('#booking-confirmation-time')!.dateTime = startsAt;
  document.querySelector('#booking-confirmation-date')!.textContent = visitDateFormat.format(start);
  document.querySelector('#booking-confirmation-clock')!.textContent = timeFormat.format(start) + ' Mountain Time';
  document.querySelector<HTMLAnchorElement>('#booking-calendar-download')!.href =
    'data:text/calendar;charset=utf-8,' + encodeURIComponent(calendarEvent);
  document.querySelector<HTMLElement>('#booking-form-panel')!.hidden = true;
  document.querySelector<HTMLElement>('#booking-confirmation')!.hidden = false;
  const heading = document.querySelector<HTMLElement>('#booking-confirmation-title')!;
  if (!awaitingConfirmation) {
    heading.textContent = 'Your appointment is confirmed.';
    document.querySelector('.confirmation-intro')!.textContent = 'We look forward to seeing you in Wheat Ridge.';
  }
  heading.focus();
}

function showTimes() {
  const selected = days.querySelector<HTMLInputElement>('input:checked')?.value;
  const slots = selected ? slotsByDay.get(selected) ?? [] : [];
  const phoneOnly = Boolean(selected && selected === phoneOnlyDate);
  const offersOtherServices = Boolean(!phoneOnly && selected && otherServiceDays.has(selected));
  dayStatus.textContent = offersOtherServices ? 'No times for your selected services on this date. Try a different service or date.' : '';
  dayStatus.hidden = !offersOtherServices;
  time.replaceChildren(new Option(phoneOnly ? 'Call for same-day availability' : offersOtherServices ? 'No times for selected services' : selected ? 'Select a time' : 'Select a date first', ''));
  for (const slot of slots) {
    time.add(new Option(timeFormat.format(new Date(slot.starts_at)), slot.starts_at));
  }
  time.disabled = slots.length === 0;
}

function showMonth(month: string) {
  shownMonth = month;
  const start = new Date(month + '-01T00:00:00Z');
  const year = start.getUTCFullYear();
  const index = start.getUTCMonth();
  const length = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
  const cells = document.createDocumentFragment();
  for (let padding = 0; padding < start.getUTCDay(); padding++) {
    const cell = document.createElement('span');
    cell.setAttribute('aria-hidden', 'true');
    cells.append(cell);
  }
  for (let day = 1; day <= length; day++) {
    const date = new Date(Date.UTC(year, index, day));
    const value = date.toISOString().slice(0, 10);
    const hasTimes = slotsByDay.has(value);
    const phoneOnly = value === phoneOnlyDate;
    const otherServices = otherServiceDays.has(value);
    const selectable = hasTimes || phoneOnly || otherServices;
    const label = document.createElement('label');
    label.className = phoneOnly ? 'booking-day booking-day--phone-only' : otherServices ? 'booking-day booking-day--other-services' : 'booking-day';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'day';
    input.value = value;
    input.required = selectable;
    input.disabled = !selectable;
    input.setAttribute('aria-label', dateFormat.format(date) + (hasTimes ? '' : phoneOnly ? ', call for same-day availability' : otherServices ? ', other services available' : ', no appointments available'));
    const number = document.createElement('span');
    number.textContent = String(day);
    label.append(input, number);
    cells.append(label);
  }
  days.replaceChildren(cells);
  monthLabel.textContent = monthFormat.format(start);
  previousMonth.disabled = month <= firstMonth;
  nextMonth.disabled = month >= lastMonth;
  showTimes();
}

function moveMonth(offset: number) {
  const month = new Date(shownMonth + '-01T00:00:00Z');
  month.setUTCMonth(month.getUTCMonth() + offset);
  const target = month.toISOString().slice(0, 7);
  if (target >= firstMonth && target <= lastMonth) showMonth(target);
}

let challengeLoading: Promise<void> | undefined;
function loadChallenge(siteKey: string) {
  challengeLoading ??= initChallenge(siteKey).catch(error => {
    challengeLoading = undefined;
    throw error;
  });
  return challengeLoading;
}

async function initChallenge(siteKey: string) {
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
  availabilityRequest?.abort();
  dateStep.disabled = true;
  retry.hidden = true;
  slotsByDay.clear();
  otherServiceDays.clear();
  phoneOnlyDate = null;
  phoneOnlyNotice.hidden = true;
  days.replaceChildren();
  monthLabel.textContent = '';
  previousMonth.disabled = true;
  nextMonth.disabled = true;
  showTimes();
  const services = selectedServices();
  if (!services.length || !visit.value) {
    calendarHelp.textContent = 'Select your services and visit preference to see available dates.';
    showStatus('');
    return;
  }
  const controller = new AbortController();
  availabilityRequest = controller;
  calendarHelp.textContent = 'Checking appointment availability…';
  showStatus(message);
  try {
    const url = new URL(form.dataset.endpoint!, window.location.href);
    services.forEach(service => url.searchParams.append('service', service));
    url.searchParams.set('visit', visit.value);
    const response = await fetch(url, {
      credentials: 'omit',
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
    });
    const result = await response.json();
    if (controller.signal.aborted) return;
    if (!response.ok || !result.ok || !Array.isArray(result.slots)) throw new Error('Availability unavailable');
    phoneOnlyDate = result.phone_only_date ?? null;
    phoneOnlyNotice.hidden = !phoneOnlyDate;
    for (const date of result.other_service_days ?? []) {
      if (date !== phoneOnlyDate) otherServiceDays.add(date);
    }
    const dates = new Set(otherServiceDays);
    if (phoneOnlyDate) dates.add(phoneOnlyDate);
    for (const slot of result.slots as Slot[]) {
      const day = slot.local_date.slice(0, 10);
      const slots = slotsByDay.get(day);
      if (slots) slots.push(slot);
      else slotsByDay.set(day, [slot]);
      dates.add(day);
    }
    if (!dates.size) {
      calendarHelp.textContent = 'No times are available for this selection. Try another service combination or call the shop.';
      retry.hidden = false;
      return;
    }
    const sortedDates = [...dates].sort();
    firstMonth = sortedDates[0].slice(0, 7);
    lastMonth = sortedDates.at(-1)!.slice(0, 7);
    showMonth(shownMonth >= firstMonth && shownMonth <= lastMonth ? shownMonth : firstMonth);
    if (slotsByDay.size) await loadChallenge(result.site_key);
    if (controller.signal.aborted) return;
    dateStep.disabled = false;
    calendarHelp.textContent = otherServiceDays.size
      ? 'Choose a date to see available times. Check dashed dates for more information.'
      : 'Choose a date to see its available times.';
  } catch {
    if (controller.signal.aborted) return;
    calendarHelp.textContent = 'Online booking is temporarily unavailable. Please try again or call the shop.';
    retry.hidden = false;
  }
}

function showFieldError(input: HTMLInputElement, hint: HTMLElement, message: string) {
  input.setCustomValidity(message);
  input.setAttribute('aria-invalid', String(Boolean(message)));
  hint.textContent = message;
  hint.hidden = !message;
}
function checkAddress(show = false) {
  const raw = Object.fromEntries(addressKeys.map(key => [key, addressInput(key).value])) as Record<typeof addressKeys[number], string>;
  const { parts, errors } = addressFeedback(raw);
  for (const key of addressKeys) {
    const input = addressInput(key);
    input.setCustomValidity(errors[key] || '');
    input.setAttribute('aria-invalid', String(show && Boolean(errors[key])));
  }
  const message = show ? addressKeys.map(key => errors[key]).find(Boolean) : '';
  addressError.textContent = message || '';
  addressError.hidden = !message;
  return parts;
}

days.addEventListener('change', () => {
  showTimes();
  showStatus('');
});
previousMonth.addEventListener('click', () => moveMonth(-1));
nextMonth.addEventListener('click', () => moveMonth(1));
function updateNotesRequirement() {
  const services = selectedServices();
  serviceChoices[0].setCustomValidity(services.length ? '' : 'Select at least one service.');
  details.required = services.some(service => ['Other', 'Diagnosis', 'Repair'].includes(service));
  notesOptional.hidden = details.required;
}
serviceGroup.addEventListener('change', () => {
  updateNotesRequirement();
  void refresh();
});
visit.addEventListener('change', () => { void refresh(); });
updateNotesRequirement();
const phoneError = document.querySelector<HTMLElement>('#booking-phone-error')!;
const emailError = document.querySelector<HTMLElement>('#booking-email-error')!;
const checkPhone = () => showFieldError(phone, phoneError, formatBookingPhone(phone));
const checkEmail = () => showFieldError(email, emailError, emailFeedback(email.value));
phone.addEventListener('input', checkPhone);
phone.addEventListener('blur', checkPhone);
email.addEventListener('input', checkEmail);
email.addEventListener('blur', checkEmail);
addressGroup.addEventListener('input', () => checkAddress(!addressError.hidden));
for (const key of addressKeys) {
  const input = addressInput(key);
  input.addEventListener('blur', () => {
    const address = checkAddress(!addressError.hidden);
    if (input.validity.valid && (key === 'state' || key === 'zip')) input.value = address[key];
    if (input.value && !input.validity.valid) checkAddress(true);
  });
}
retry.addEventListener('click', () => { void refresh(); });

function applyCouponFromQuery() {
  const coupon = matchCoupon(new URLSearchParams(window.location.search).get('coupon'));
  if (!coupon) return;
  const indicator = document.querySelector<HTMLElement>('#booking-coupon-applied');
  if (indicator) {
    indicator.hidden = false;
    indicator.textContent = `Coupon ${coupon} will be included with this request. Mention the code at check-in.`;
  }
  if (details.value.trim()) return;
  details.value = `Coupon code: ${coupon}`;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (fields.disabled) return;
  checkPhone();
  checkEmail();
  const address = checkAddress();
  const name = form.elements.namedItem('first_name') as HTMLInputElement;
  const lastName = form.elements.namedItem('last_name') as HTMLInputElement;
  name.setCustomValidity(name.value && !name.value.trim() ? 'Enter a first name.' : '');
  lastName.setCustomValidity(lastName.value && !lastName.value.trim() ? 'Enter a last name.' : '');
  updateNotesRequirement();
  details.setCustomValidity(details.required && details.value && !details.value.trim() ? 'Enter more information about the service.' : '');

  const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea');
  const invalid = Array.from(controls).find(field => field.willValidate && !field.validity.valid);
  if (invalid) {
    if (addressGroup.contains(invalid)) checkAddress(true);
    invalid.focus({ preventScroll: true });
    invalid.scrollIntoView({ block: 'nearest' });
    invalid.reportValidity();
    return;
  }
  if (dateStep.disabled || time.disabled) {
    if (!phoneOnlyNotice.hidden && days.querySelector<HTMLInputElement>('input:checked')?.value === phoneOnlyDate) {
      phoneOnlyNotice.querySelector('a')?.focus();
      return;
    }
    showStatus(dayStatus.textContent || calendarHelp.textContent || '', true);
    return;
  }
  const token = widget === undefined ? undefined : turnstile?.getResponse(widget);
  if (!token) {
    showStatus('Complete the verification before booking.', true);
    return;
  }
  const data = new FormData(form);
  data.delete('day');
  for (const key of addressKeys) data.delete(key);
  data.delete('service_types');
  const booking = { ...Object.fromEntries(data), service_types: selectedServices(), address };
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
      fields.disabled = false;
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
    if (response.ok && result.ok) {
      try {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'appointment_request', {
            event_category: 'lead',
            event_label: 'appointments_form',
          });
        }
      } catch {
        // Confirmation still shows if analytics is unavailable or throws.
      }
    }
    showConfirmation(submittedAt, result.ends_at, pending.id, result.needs_confirmation);
  } catch (error) {
    fields.disabled = false;
    if (widget !== undefined) turnstile?.reset(widget);
    showStatus(error instanceof Error && error.name === 'Error' ? error.message : 'We couldn’t confirm your booking. Try again or call the shop.', true);
  }
});
fields.disabled = false;
applyCouponFromQuery();
void refresh();
