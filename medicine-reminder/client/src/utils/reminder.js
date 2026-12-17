// A pending medicine stays "Due Now" for this many minutes, then becomes "Missed"
export const DUE_WINDOW_MINUTES = 30;

// Today's date as YYYY-MM-DD in the user's local time
export function todayString(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function getLabel(medicine, now = new Date()) {
  if (medicine.status === 'Taken') return 'Taken';

  const [year, month, day] = medicine.date.slice(0, 10).split('-').map(Number);
  const [hours, minutes] = medicine.time.split(':').map(Number);
  const scheduled = new Date(year, month - 1, day, hours, minutes);

  const minutesPassed = (now - scheduled) / 60000;
  if (minutesPassed < 0) return 'Upcoming';
  if (minutesPassed <= DUE_WINDOW_MINUTES) return 'Due Now';
  return 'Missed';
}

// "14:30" -> "2:30 PM"
export function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${period}`;
}
