"use client";

/* A Tashkent date and a 24-hour time, as "YYYY-MM-DDTHH:MM" — the value
 * <input type="datetime-local"> used to give.
 *
 * That input draws its clock in the computer's own format, so on a machine
 * set to 12 hours a round at half past midnight read "12:30 AM" and an exam
 * at 14:00 read "02:00 PM". Schools here write time on 24 hours, and the page
 * cannot make the browser's own field do that, so the time is two selects. */

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS = Array.from({ length: 24 }, (_, h) => pad(h));
const MINUTES = Array.from({ length: 12 }, (_, i) => pad(i * 5));

export function DateTime24({ value, onChange, disabled, label }: {
  value: string; onChange: (value: string) => void; disabled?: boolean; label?: string;
}) {
  const [date = "", time = ""] = value.split("T");
  const [hour = "09", minute = "00"] = time.split(":");
  // A saved time off the five-minute grid (18:37) is still offered as itself.
  const minutes = MINUTES.includes(minute) ? MINUTES : [...MINUTES, minute].sort();
  const set = (d: string, h: string, m: string) => onChange(d ? `${d}T${h}:${m}` : "");
  return <span className="dt24" role="group" aria-label={label}>
    <input type="date" value={date} disabled={disabled} onChange={(e) => set(e.target.value, hour, minute)} />
    <span className="dt24-time">
      <select value={hour} disabled={disabled} onChange={(e) => set(date, e.target.value, minute)} aria-label="HH">
        {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
      </select>
      <b aria-hidden>:</b>
      <select value={minute} disabled={disabled} onChange={(e) => set(date, hour, e.target.value)} aria-label="MM">
        {minutes.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
    </span>
  </span>;
}
