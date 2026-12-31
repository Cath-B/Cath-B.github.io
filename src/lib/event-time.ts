// Which events are over. Used both when the site is built and in the visitor's browser:
// the site is only rebuilt when something changes, so the browser has the last word.
// Times are compared as Stockholm local time in the form "2027-01-21T20:00".

export function stockholmNow(now = new Date()): string {
  return now.toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm', dateStyle: 'short', timeStyle: 'short' }).replace(' ', 'T');
}

/** Coming events first, soonest at the top, then past events, latest at the top. */
export function sortByEnd<T>(items: T[], endOf: (item: T) => string, now: string): { coming: T[]; past: T[] } {
  const sorted = [...items].sort((a, b) => endOf(a).localeCompare(endOf(b)));
  return {
    coming: sorted.filter((item) => endOf(item) > now),
    past: sorted.filter((item) => endOf(item) <= now).reverse(),
  };
}
