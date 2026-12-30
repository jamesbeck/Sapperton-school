const london = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function schoolDay(now = new Date()) {
  return london.format(now);
}

// At the next UTC midnight London has either just reached midnight or
// reached it an hour earlier. Both UK clock changes happen after midnight.
export function nextSchoolMidnight(now: Date) {
  const tomorrow = Date.parse(schoolDay(now) + "T00:00:00Z") + 86400000;
  return schoolDay(new Date(tomorrow - 3600000)) ===
    schoolDay(new Date(tomorrow))
    ? tomorrow - 3600000
    : tomorrow;
}

type DatedEvent = { date: string; endDate?: string | null };

// Payload calendar dates are day fields. Times are separate display text.
// Keep multi-day events visible through their last day.
export function upcoming<T extends DatedEvent>(
  events: T[],
  today: string,
  week = false,
) {
  const until = new Date(Date.parse(today + "T00:00:00Z") + 7 * 86400000)
    .toISOString()
    .slice(0, 10);
  return events.filter(
    (event) =>
      (event.endDate || event.date).slice(0, 10) >= today &&
      (!week || event.date.slice(0, 10) < until),
  );
}
