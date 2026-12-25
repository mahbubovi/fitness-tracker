// Local calendar date, n days ago, as YYYY-MM-DD
export function dayKey(n = 0) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const pad = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export const total = (list, day, metric) =>
  list.filter((a) => a.day === day).reduce((sum, a) => sum + a[metric], 0);
