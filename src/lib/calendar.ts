import { siteConfig as defaultSiteConfig, type SiteConfig } from '@/config/site';

export interface CalendarEventInput {
  uid: string;
  summary: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  timeZone: string;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function formatUtcTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function formatLocalTimestampInZone(isoString: string, timeZone: string): string {
  const date = new Date(isoString);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const hour = map.hour === '24' ? '00' : map.hour;
  return `${map.year}${map.month}${map.day}T${hour}${map.minute}${map.second}`;
}

function extractOffsetForVTimezone(isoString: string): string | null {
  const match = isoString.match(/([+-]\d{2}):?(\d{2})$/);
  if (!match) return null;
  return `${match[1]}${match[2]}`;
}

function buildVTimezone(timeZone: string, offset: string): string[] {
  return [
    'BEGIN:VTIMEZONE',
    `TZID:${timeZone}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    `TZOFFSETFROM:${offset}`,
    `TZOFFSETTO:${offset}`,
    'END:STANDARD',
    'END:VTIMEZONE',
  ];
}

function buildVEvent(event: CalendarEventInput, dtStamp: string): string[] {
  const offset = extractOffsetForVTimezone(event.startIso);
  const useTzid = Boolean(event.timeZone && offset);

  const dtStartLine = useTzid
    ? `DTSTART;TZID=${event.timeZone}:${formatLocalTimestampInZone(event.startIso, event.timeZone)}`
    : `DTSTART:${formatUtcTimestamp(new Date(event.startIso))}`;

  const dtEndLine = useTzid
    ? `DTEND;TZID=${event.timeZone}:${formatLocalTimestampInZone(event.endIso, event.timeZone)}`
    : `DTEND:${formatUtcTimestamp(new Date(event.endIso))}`;

  return [
    'BEGIN:VEVENT',
    `UID:${event.uid}`,
    `DTSTAMP:${dtStamp}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(event.summary)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
  ];
}

/**
 * Generates an RFC 5545 .ics calendar string containing both the wedding
 * ceremony and the reception events with timezone metadata and venues.
 */
export function generateWeddingIcs(config: SiteConfig = defaultSiteConfig): string {
  const { couple, ceremony, reception } = config;
  const dtStamp = formatUtcTimestamp(new Date());

  const events: CalendarEventInput[] = [
    {
      uid: 'ajay-vyshna-ceremony@wedding-invitation',
      summary: `${couple.partnerOne} & ${couple.partnerTwo} — ${ceremony.eventLabel}`,
      description: `Wedding ceremony of ${couple.partnerOneFull} and ${couple.partnerTwoFull}.`,
      location: ceremony.venue,
      startIso: ceremony.dateTimeIso,
      endIso: ceremony.endDateTimeIso,
      timeZone: ceremony.timeZone,
    },
    {
      uid: 'ajay-vyshna-reception@wedding-invitation',
      summary: `${couple.partnerOne} & ${couple.partnerTwo} — Wedding Reception`,
      description: `Wedding reception celebrating ${couple.partnerOneFull} and ${couple.partnerTwoFull}.`,
      location: reception.venue,
      startIso: reception.startDateTimeIso,
      endIso: reception.endDateTimeIso,
      timeZone: reception.timeZone,
    },
  ];

  const seenTimeZones = new Set<string>();
  const vTimezoneLines: string[] = [];

  for (const event of events) {
    const offset = extractOffsetForVTimezone(event.startIso);
    if (event.timeZone && offset && !seenTimeZones.has(event.timeZone)) {
      seenTimeZones.add(event.timeZone);
      vTimezoneLines.push(...buildVTimezone(event.timeZone, offset));
    }
  }

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ajay & Vyshna Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...vTimezoneLines,
    ...events.flatMap((event) => buildVEvent(event, dtStamp)),
    'END:VCALENDAR',
    '',
  ];

  return lines.join('\r\n');
}

/**
 * Triggers a browser download for the generated wedding .ics file.
 */
export function downloadWeddingCalendar(config: SiteConfig = defaultSiteConfig): void {
  const icsContent = generateWeddingIcs(config);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${defaultSiteConfig.couple.partnerOne.toLowerCase()}-${defaultSiteConfig.couple.partnerTwo.toLowerCase()}-wedding.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
