/** Milliseconds per second. */
const MS_PER_SECOND = 1000;

/** Seconds per minute. */
const SECONDS_PER_MINUTE = 60;

/**
 * Formats a duration as minutes and seconds.
 * @param durationMs - Duration in milliseconds
 * @returns Text such as "2:05"
 */
export function formatDuration(durationMs: number): string {
  const totalSeconds = Math.round(durationMs / MS_PER_SECOND);
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  return `${minutes}:${padTwoDigits(seconds)}`;
}

/**
 * Formats a point in time as time and short date.
 * @param timestamp - Milliseconds since 1970
 * @returns Text such as "17:26 | 15.12.26"
 */
export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  const time = `${padTwoDigits(date.getHours())}:${padTwoDigits(date.getMinutes())}`;
  const day = `${padTwoDigits(date.getDate())}.${padTwoDigits(date.getMonth() + 1)}.${padTwoDigits(date.getFullYear() % 100)}`;
  return `${time} | ${day}`;
}

/**
 * Adds a leading zero to numbers below 10.
 * @param value - Number to format
 * @returns The number with at least two digits
 */
function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}
