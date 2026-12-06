const ARGENTINA_TIMEZONE = 'America/Argentina/Buenos_Aires';
const ARGENTINA_UTC_OFFSET_HOURS = -3;

function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatArgentinaTime(date: Date = new Date()): string {
  if (Number.isNaN(date.getTime())) {
    return '--:--';
  }

  try {
    return new Intl.DateTimeFormat('es-AR', {
      timeZone: ARGENTINA_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    const shifted = new Date(date.getTime() + ARGENTINA_UTC_OFFSET_HOURS * 60 * 60 * 1000);
    return `${padTwoDigits(shifted.getUTCHours())}:${padTwoDigits(shifted.getUTCMinutes())}`;
  }
}
