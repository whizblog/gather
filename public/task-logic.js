const escapeICS = (s) =>
  String(s)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
export const conflicts = (events) =>
  events.some((a, i) =>
    events.some(
      (b, j) =>
        j > i &&
        Date.parse(a.start) < Date.parse(b.end) &&
        Date.parse(b.start) < Date.parse(a.end),
    ),
  );
export function calendar(events) {
  const utc = (s) =>
    new Date(s)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z/, 'Z');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Whiz Gather//Agenda//EN',
    ...events.flatMap((e) => [
      'BEGIN:VEVENT',
      'UID:' + e.id + '@gather.example',
      'DTSTAMP:20261209T000000Z',
      'DTSTART:' + utc(e.start),
      'DTEND:' + utc(e.end),
      'SUMMARY:' + escapeICS(e.title),
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
