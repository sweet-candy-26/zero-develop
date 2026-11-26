/**
 * Converts any time string (24-hour, 12-hour, or raw digits) to a clean 12-hour format with AM/PM.
 * e.g.:
 *  "16:45" -> "04:45 PM"
 *  "9:30"  -> "09:30 AM"
 *  "00:15" -> "12:15 AM"
 *  "12:00" -> "12:00 PM"
 *  "4:45pm" -> "04:45 PM"
 */
export function formatTo12Hour(raw: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();

  // If already has AM/PM
  const ampmMatch = trimmed.match(/^(\d{1,2}):(\d{2})\s*(am|pm|AM|PM)$/i);
  if (ampmMatch) {
    const h = parseInt(ampmMatch[1], 10);
    const m = ampmMatch[2];
    const period = ampmMatch[3].toUpperCase();
    const formattedHour = h < 10 ? `0${h}` : `${h}`;
    return `${formattedHour}:${m} ${period}`;
  }

  // 24-hour match: HH:MM or H:MM
  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})/);
  if (match24) {
    let hour = parseInt(match24[1], 10);
    const minute = match24[2];

    if (hour >= 0 && hour <= 23) {
      const period = hour >= 12 ? 'PM' : 'AM';
      if (hour === 0) {
        hour = 12;
      } else if (hour > 12) {
        hour = hour - 12;
      }
      const formattedHour = hour < 10 ? `0${hour}` : `${hour}`;
      return `${formattedHour}:${minute} ${period}`;
    }
  }

  return trimmed;
}

export const HOURS_12 = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
export const MINUTES_12 = ['00', '15', '30', '45'];
