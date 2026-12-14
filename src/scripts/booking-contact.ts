export const addressKeys = ['street', 'unit', 'city', 'state', 'zip'] as const;
type AddressField = typeof addressKeys[number];
type Address = Record<AddressField, string>;
const states = new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AS GU MP PR VI AA AE AP FM MH PW'.split(' '));
const lengths = { street: 100, unit: 30, city: 80, state: 2, zip: 10 };

export function addressFeedback(address: Address) {
  const parts = Object.fromEntries(addressKeys.map(key => [key, address[key].trim()])) as Address;
  const errors: Partial<Address> = {};
  if (!Object.values(parts).some(Boolean)) return { parts, errors };
  parts.state = parts.state.toUpperCase();
  if (/^\d{9}$/.test(parts.zip)) parts.zip = parts.zip.replace(/^(\d{5})(\d{4})$/, '$1-$2');
  for (const key of addressKeys) {
    if (parts[key].length > lengths[key] || /[\x00-\x1f\x7f]/.test(parts[key])) errors[key] = 'Enter this address field on one line within its character limit.';
  }
  if (!parts.street) errors.street = 'Enter the street address.';
  if (!parts.city) errors.city = 'Enter the city.';
  if (!states.has(parts.state)) errors.state = 'Enter a valid two-letter state code, such as CO.';
  if (!/^\d{5}(?:-\d{4})?$/.test(parts.zip)) errors.zip = 'Enter a 5-digit ZIP code or ZIP+4.';
  return { parts, errors };
}

export function emailFeedback(raw: string) {
  const value = raw.trim();
  if (!value) return '';
  const [local, domain, extra] = value.split('@');
  const labels = domain?.split('.') ?? [];
  const localPart = /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+$/i;
  const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  return value.length <= 150 && local.length <= 64 && extra === undefined && localPart.test(local)
    && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..') && labels.length >= 2
    && labels.every(label => domainLabel.test(label))
    ? '' : 'Enter a valid email address, such as name@example.com.';
}

export function formatBookingPhone(input: HTMLInputElement) {
  const value = input.value.trim();
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  const withCountry = /^1\d{10}$/.test(digits);
  if (!/^\+?[\d ().-]+$/.test(value) || (!withCountry && (digits.length !== 10 || value.startsWith('+')))) {
    return 'Enter a 10-digit phone number, optionally preceded by 1.';
  }
  const local = withCountry ? digits.slice(1) : digits;
  const formatted = `(${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  if (input.value !== formatted) {
    const before = input.value.slice(0, input.selectionStart ?? input.value.length).replace(/\D/g, '').length;
    const count = Math.max(0, before - Number(withCountry));
    let cursor = 0, seen = 0;
    while (seen < count && cursor < formatted.length) if (/\d/.test(formatted[cursor++])) seen++;
    input.value = formatted;
    input.setSelectionRange(cursor, cursor);
  }
  return '';
}
