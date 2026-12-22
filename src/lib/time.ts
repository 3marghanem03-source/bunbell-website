import { site, type Shift } from '../data/site';
import { weekendOffer } from '../data/offers';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const formatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: site.timezone, hourCycle: 'h23', weekday: 'short',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});

export function ammanTime(now: Date) {
  const p = Object.fromEntries(formatter.formatToParts(now).map((x) => [x.type, x.value]));
  return {
    day: DAYS.indexOf(p.weekday),
    date: `${p.year}-${p.month}-${p.day}`,
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** The shift running right now, or null when closed. After midnight this is the previous day's shift. */
export function currentShift(now: Date, hours: Shift[] = site.hours): Shift | null {
  const { day, minutes } = ammanTime(now);
  for (const shift of hours) {
    const open = toMinutes(shift.open);
    const close = toMinutes(shift.close);
    const overnight = close <= open;
    if (shift.day === day && minutes >= open && (overnight || minutes < close)) return shift;
    if (overnight && (shift.day + 1) % 7 === day && minutes < close) return shift;
  }
  return null;
}

export type OfferStatus = 'active' | 'upcoming' | 'ended';

export function offerStatus(now: Date, offer: { validDays: number[]; endDate: string } = weekendOffer): OfferStatus {
  const { day, date } = ammanTime(now);
  if (date > offer.endDate) return 'ended';
  return offer.validDays.includes(day) ? 'active' : 'upcoming';
}

/** "14:00" -> "2:00 PM" */
export function formatHour(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}
