export type Turnstile = {
  render: (target: string, options: { sitekey: string; action: string; size: string }) => string;
  getResponse: (widget: string) => string | undefined;
  reset: (widget: string) => void;
};

export async function verification(siteKey: string, target: string, action: 'nichols_contact' | 'nichols_booking') {
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); reject(new Error('Challenge unavailable')); };
    document.head.append(script);
  });
  const turnstile = (window as Window & { turnstile?: Turnstile }).turnstile;
  if (!turnstile) throw new Error('Challenge unavailable');
  const widget = turnstile.render(target, { sitekey: siteKey, action, size: 'flexible' });
  return { turnstile, widget };
}
