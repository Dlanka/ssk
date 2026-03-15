/**
 * Formats total minutes into hours and minutes format
 * @param totalMinutes - Total duration in minutes
 * @returns Formatted string in "Xh Ym" format (e.g., "1h 45m", "2h 30m")
 */
export function formatMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours}h ${minutes}m`;
}
