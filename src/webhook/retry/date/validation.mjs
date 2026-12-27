const WEEKDAYS = new Map([
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
]);

function validateRetryDate({ weekday, day, month, year, time }) {
  const weekdayName = WEEKDAYS.get(weekday.slice(0, 3));
  const [hours, minutes, seconds] = time.split(":").map(Number);
  if (hours > 23 || minutes > 59 || seconds > 59) return null;
  const monthIndex = new Date(`${month} 1, 2000`).getMonth();
  if (Number.isNaN(monthIndex)) return null;
  const dateObject = new Date(0);
  dateObject.setUTCFullYear(year, monthIndex, day);
  dateObject.setUTCHours(hours, minutes, seconds, 0);
  const date = dateObject.getTime();
  if (!Number.isFinite(date)) return null;
  const parsed = new Date(date);
  if (
    parsed.getUTCDate() !== day ||
    parsed.getUTCFullYear() !== year ||
    parsed.toUTCString().slice(8, 11) !== month ||
    WEEKDAYS.get(parsed.toUTCString().slice(0, 3)) !== weekdayName
  ) {
    return null;
  }
  return Math.max(0, date - Date.now());
}

export default validateRetryDate;
