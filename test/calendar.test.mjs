import test from 'node:test';
import assert from 'node:assert/strict';
import { conflicts, calendar } from '../public/task-logic.js';
const event = {
  id: 'a',
  title: 'Talk, demo; notes\nnext',
  start: '2027-05-14T10:30:00+02:00',
  end: '2027-05-14T11:30:00+02:00',
};
test('agenda detects overlap but permits back-to-back sessions', () => {
  assert.equal(
    conflicts([
      event,
      { ...event, id: 'b', start: event.end, end: '2027-05-14T12:00:00+02:00' },
    ]),
    false,
  );
  assert.equal(
    conflicts([
      event,
      { ...event, id: 'b', start: '2027-05-14T11:00:00+02:00' },
    ]),
    true,
  );
});
test('calendar converts event offsets to UTC and escapes content without adding properties', () => {
  const s = calendar([event]);
  assert.ok(s.includes('DTSTART:20270514T083000Z'));
  assert.ok(s.includes('SUMMARY:Talk\\, demo\\; notes\\nnext'));
  assert.equal(s.split('BEGIN:VEVENT').length, 2);
  assert.ok(s.endsWith('END:VCALENDAR\r\n'));
});
