import { describe, expect, it } from 'vitest';
import { ammanTime, currentShift, formatHour, offerStatus } from './time';

// Amman is UTC+3. 2026-12-24 is a Thursday.
const at = (local: string) => new Date(`${local}:00+03:00`);
const open = (local: string) => currentShift(at(local))?.day ?? null;

describe('opening hours', () => {
  it.each([
    ['1:00 AM Friday belongs to Thursday', '2026-12-25T01:00', 4],
    ['3:59 AM Friday is still Thursday', '2026-12-25T03:59', 4],
    ['4:00 AM Friday is closed', '2026-12-25T04:00', null],
    ['10:00 AM Friday is closed', '2026-12-25T10:00', null],
    ['1:59 PM Friday is closed', '2026-12-25T13:59', null],
    ['2:00 PM Friday opens', '2026-12-25T14:00', 5],
    ['3:30 AM Saturday belongs to Friday', '2026-12-26T03:30', 5],
    ['4:00 AM Saturday is closed', '2026-12-26T04:00', null],
    ['10:00 AM Saturday opens', '2026-12-26T10:00', 6],
    ['1:59 AM Sunday belongs to Saturday (week wrap)', '2026-12-27T01:59', 6],
    ['2:00 AM Sunday is closed', '2026-12-27T02:00', null],
    ['1:30 AM Thursday belongs to Wednesday', '2026-12-24T01:30', 3],
    ['3:00 AM Thursday is closed', '2026-12-24T03:00', null],
    ['9:59 AM Monday is closed', '2026-12-21T09:59', null],
    ['midnight Monday to Tuesday is open', '2026-12-22T00:00', 1],
  ])('%s', (_name, local, day) => expect(open(local)).toBe(day));

  it('uses Amman time whatever the device timezone', () => {
    expect(ammanTime(new Date('2026-12-24T22:30:00Z'))).toEqual({ day: 5, date: '2026-12-25', minutes: 90 });
  });
  it('formats hours', () => {
    expect([formatHour('10:00'), formatHour('14:00'), formatHour('02:00')]).toEqual(['10:00 AM', '2:00 PM', '2:00 AM']);
  });
});

describe('weekend offer', () => {
  it.each([
    ['2026-12-24T23:59', 'upcoming'],
    ['2026-12-25T00:00', 'active'],
    ['2026-12-26T23:59', 'active'],
    ['2026-12-27T00:00', 'upcoming'],
    ['2026-12-31T23:59', 'upcoming'],
    ['2027-01-01T00:00', 'ended'], // a Friday, but past the end date
  ])('%s is %s', (local, status) => expect(offerStatus(at(local))).toBe(status));
});
