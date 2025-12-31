
export const getCalendarWebLinks = (title: string, date: string, time: string, description: string) => {
  const [hourStr, minuteStr] = time.split(':');
  const isPM = time.includes('PM');
  let hours = parseInt(hourStr);
  if (isPM && hours < 12) hours += 12;
  if (!isPM && hours === 12) hours = 0;
  const minutes = parseInt(minuteStr.split(' ')[0]);

  const start = new Date(date);
  start.setHours(hours, minutes, 0);
  const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour

  const formatISO = (d: Date) => d.toISOString().replace(/-|:|\.\d+/g, '');
  const formatO365 = (d: Date) => d.toISOString();

  // Google Calendar URL
  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatISO(start)}/${formatISO(end)}&details=${encodeURIComponent(description)}&location=Microsoft+Teams`;

  // Outlook/Office 365 URL (Preferred for FifeHouse)
  const outlookUrl = `https://outlook.office.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description)}&startdt=${formatO365(start)}&enddt=${formatO365(end)}&location=Microsoft+Teams`;

  return { googleUrl, outlookUrl };
};

// Keep for legacy if needed, but we will prioritize web links
export const downloadIcsFile = (title: string, date: string, time: string, description: string) => {
  const [hourStr, minuteStr] = time.split(':');
  const isPM = time.includes('PM');
  let hours = parseInt(hourStr);
  if (isPM && hours < 12) hours += 12;
  if (!isPM && hours === 12) hours = 0;
  const minutes = parseInt(minuteStr.split(' ')[0]);

  const startDate = new Date(date);
  startDate.setHours(hours, minutes, 0);
  const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
  const formatDate = (d: Date) => d.toISOString().replace(/-|:|\.\d+/g, '');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FifeHouse//IT Training//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    'LOCATION:Microsoft Teams (Online)',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `${title.replace(/\s+/g, '_')}_Training.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
