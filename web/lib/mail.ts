/**
 * Inboxes behind the "email us" buttons. The addresses are never written into the page: each is
 * put together only when a button is pressed, so they are not shown and are not in the HTML.
 */
const BOOK = {
  general: ['accounts', 'oribi.com.na'],
  sales: ['clifford.steyn', 'oribi.com.na'],
} as const;

export type Inbox = keyof typeof BOOK;

export function address(inbox: Inbox): string {
  return BOOK[inbox].join('@');
}

/** Buyers and off-takers go to sales; everything else goes to the general inbox. */
export function inboxFor(type: string, interest: string): Inbox {
  return type === 'Off-taker' || interest === 'Buying Oribi produce' ? 'sales' : 'general';
}

export function mailHref(inbox: Inbox, subject = '', body = ''): string {
  const q = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join('&');
  return `mailto:${address(inbox)}${q ? `?${q}` : ''}`;
}
