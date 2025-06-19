export const generateCalendarInvite = (): string => {
  const startDate = new Date('2025-06-30T11:00:00-07:00'); // MST
  const endDate = new Date('2025-06-30T11:30:00-07:00'); // 30 minutes later
  
  // Format dates for ICS (YYYYMMDDTHHMMSSZ)
  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wall Pilates Studio//Webinar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `DTSTAMP:${formatDate(new Date())}`,
    'UID:wall-pilates-webinar-' + Date.now() + '@wallpilatesstudio.com',
    'SUMMARY:Intro to Wall Pilates - Live Webinar',
    'DESCRIPTION:Join us for a free, 30-minute introduction to wall pilates. We\\\'ll explore the basics and give you some moves to try at home. Zoom link will be provided 24 hours before the event.',
    'LOCATION:Zoom (link provided via email)',
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'BEGIN:VALARM',
    'TRIGGER:-PT15M', // 15 minutes before
    'DESCRIPTION:Wall Pilates Webinar starting in 15 minutes',
    'ACTION:DISPLAY',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  
  return icsContent;
};