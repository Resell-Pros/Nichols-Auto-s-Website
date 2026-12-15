/**
 * Shop hours come from the same Resell Pros feed the appointment calendar uses.
 * The browser calls GET {bookingApi}?view=hours. This module also calls it at
 * build time so crawlers see the hours in HTML and JSON-LD.
 *
 * The feed is a list of calendar days, not a stored phone number.
 * Resell Pros rejects the request unless Origin is an allowed site host.
 * Hours are baked in at build time. Rebuild after they change in Resell Pros,
 * or run a scheduled Workers build. A Worker-side fetch with a short cache
 * would pick up changes without a rebuild, but this site serves prebuilt HTML.
 */

export type ShopDay = {
  local_date: string;
  opens: string | null;
  closes: string | null;
  special: boolean;
  closed: boolean | null;
};

export type WeeklyDay = {
  day: string;
  opens: string | null;
  closes: string | null;
  closed: boolean;
};

export type ShopSchedule = {
  source: 'resellpros' | 'fallback';
  days: ShopDay[];
  weekly: WeeklyDay[];
  prose: string;
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string | string[];
    opens?: string;
    closes?: string;
  }[];
};

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

export const bookingApi = import.meta.env.PUBLIC_BOOKING_API || 'https://resellpros.com/api/appointments/online';

/** Origin Resell Pros allows for this shop. Override with PUBLIC_BOOKING_ORIGIN. */
const bookingOrigin = import.meta.env.PUBLIC_BOOKING_ORIGIN || 'https://nichols-auto-s-website.madradretrotoys.workers.dev';

export const hoursUrl = () => {
  const url = new URL(bookingApi);
  url.searchParams.set('view', 'hours');
  return url;
};

const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
const dayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatClock = (value: string) => clock.format(new Date(`2000-01-01T${value}Z`));

export const formatDayLabel = (day: ShopDay) => {
  const label = dayLabel.format(new Date(`${day.local_date}T00:00:00Z`));
  return day.special ? `${label} · Special hours` : label;
};

export const formatDayValue = (day: Pick<ShopDay, 'opens' | 'closes' | 'closed'>) => {
  if (day.closed) return 'Closed';
  if (day.opens && day.closes) return `${formatClock(day.opens)}–${formatClock(day.closes)}`;
  return 'Call to confirm';
};

const hhmm = (value: string) => value.slice(0, 5);

const fallbackWeekly = (): WeeklyDay[] => WEEKDAYS.map(day => {
  if (day === 'Sunday') return { day, opens: null, closes: null, closed: true };
  if (day === 'Saturday') return { day, opens: '09:00:00', closes: '15:00:00', closed: false };
  return { day, opens: '08:30:00', closes: '17:30:00', closed: false };
});

const weekdayOf = (localDate: string) => WEEKDAYS[new Date(`${localDate}T00:00:00Z`).getUTCDay()];

export function weeklyFromDays(days: ShopDay[]): WeeklyDay[] {
  const found = new Map<string, WeeklyDay>();
  for (const day of days) {
    if (day.special || day.closed === null) continue;
    const name = weekdayOf(day.local_date);
    if (!found.has(name)) found.set(name, { day: name, opens: day.opens, closes: day.closes, closed: day.closed });
  }
  return fallbackWeekly().map(day => found.get(day.day) ?? day);
}

function groupWeekly(weekly: WeeklyDay[]) {
  const order = [...WEEKDAYS.slice(1), WEEKDAYS[0]];
  const groups: { days: string[]; value: string; opens: string | null; closes: string | null; closed: boolean }[] = [];
  for (const name of order) {
    const day = weekly.find(item => item.day === name)!;
    const value = formatDayValue(day);
    const previous = groups[groups.length - 1];
    if (previous && previous.value === value) previous.days.push(name);
    else groups.push({ days: [name], value, opens: day.opens, closes: day.closes, closed: day.closed });
  }
  return groups;
}

const rangeLabel = (days: string[]) => days.length === 1 ? days[0] : `${days[0]}–${days[days.length - 1]}`;

export function scheduleFromDays(days: ShopDay[], source: ShopSchedule['source']): ShopSchedule {
  const weekly = weeklyFromDays(days);
  const groups = groupWeekly(weekly);
  const prose = groups.map(group => `${rangeLabel(group.days)}, ${group.value}`).join('. ') + '.';
  const openingHoursSpecification = groups.filter(group => !group.closed && group.opens && group.closes).map(group => ({
    '@type': 'OpeningHoursSpecification' as const,
    dayOfWeek: group.days.length === 1 ? group.days[0] : group.days,
    opens: hhmm(group.opens!),
    closes: hhmm(group.closes!),
  }));
  return { source, days, weekly, prose, openingHoursSpecification };
}

export function isShopDayList(value: unknown): value is ShopDay[] {
  return Array.isArray(value) && value.some(day => day && typeof day === 'object' && 'closed' in day && day.closed !== null);
}

async function fetchShopDays(): Promise<ShopDay[] | null> {
  try {
    const response = await fetch(hoursUrl(), {
      headers: { Accept: 'application/json', Origin: bookingOrigin },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const body = await response.json() as { hours?: unknown };
    return isShopDayList(body.hours) ? body.hours : null;
  } catch {
    return null;
  }
}

let pending: Promise<ShopSchedule> | undefined;

/** One fetch per build. Later pages reuse it. */
export function loadShopSchedule(): Promise<ShopSchedule> {
  pending ??= fetchShopDays().then(days => days ? scheduleFromDays(days, 'resellpros') : scheduleFromDays([], 'fallback'));
  return pending;
}
