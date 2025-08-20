/**
 * Utility functions for calendar integration
 */

export interface CalendarEvent {
  title: string;
  description?: string;
  location?: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
}

/**
 * Generate Google Calendar URL for adding an event
 */
export const generateGoogleCalendarUrl = (event: CalendarEvent): string => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toISOString().replace(/[:-]/g, '').replace(/\.\d{3}/, '');
  };

  const baseUrl = 'https://calendar.google.com/calendar/render';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${formatDate(event.startTime)}/${formatDate(event.endTime)}`,
    details: event.description || '',
    location: event.location || '',
    sf: 'true',
    output: 'xml'
  });

  return `${baseUrl}?${params.toString()}`;
};

/**
 * Generate iCal/ICS file content for downloading
 */
export const generateICalContent = (event: CalendarEvent): string => {
  const formatICalDate = (dateStr: string) => {
    return new Date(dateStr).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const icalContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vibe Code//Event Calendar//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatICalDate(event.startTime)}`,
    `DTEND:${formatICalDate(event.endTime)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description || ''}`,
    `LOCATION:${event.location || ''}`,
    `UID:${Date.now()}@vibecode.com`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  return icalContent;
};

/**
 * Download iCal file
 */
export const downloadICalFile = (event: CalendarEvent) => {
  const content = generateICalContent(event);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${event.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};