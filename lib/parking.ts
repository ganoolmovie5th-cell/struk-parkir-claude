// Tarif mobil: Rp 5.000 jam pertama, +Rp 4.000 tiap jam berikutnya (jam berjalan dihitung penuh).
export const FIRST_HOUR = 5000;
export const NEXT_HOUR = 4000;

export const calcFee = (sec: number) =>
  sec <= 0 ? 0 : FIRST_HOUR + Math.max(0, Math.ceil(sec / 3600) - 1) * NEXT_HOUR;

export const durationText = (sec: number) => {
  const s = Math.max(0, sec);
  return `${Math.floor(s / 3600)} hours ${Math.floor((s % 3600) / 60)} minutes ${s % 60} seconds`;
};

export const rupiah = (n: number) => n.toLocaleString("id-ID");

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const p2 = (n: number) => String(n).padStart(2, "0");

// input: "YYYY-MM-DDTHH:mm:ss" (datetime-local, step=1)
export const parseLocal = (v: string) => {
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) return null;
  const [y, mo, d, h, mi, s] = m.slice(1).map((x) => Number(x ?? 0));
  return new Date(y, mo - 1, d, h, mi, s || 0);
};

export const fmtDate = (d: Date) =>
  `${p2(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
