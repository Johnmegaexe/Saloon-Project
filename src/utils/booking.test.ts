import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingMailto,
  createSavedBooking,
  formatDuration,
  formatPrice,
  generateBookingRef,
  getTimeSlotsForDate,
  isValidEmail,
  isValidPhone,
  SUNDAY_SLOTS,
  validateBookingForm,
  WEEKDAY_SLOTS,
} from './booking';

test('phone validation accepts salon number and international formats', () => {
  assert.equal(isValidPhone('07034533489'), true);
  assert.equal(isValidPhone('+234 703 453 3489'), true);
  assert.equal(isValidPhone('(070) 3453-3489'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc-def-ghij'), false);
});

test('email validation catches invalid formats', () => {
  assert.equal(isValidEmail('saloonglow@gmail.com'), true);
  assert.equal(isValidEmail('client.name@domain.co'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b'), false);
});

test('duration and price formatting render cleanly', () => {
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(90), '1 hr 30 min');
  assert.equal(formatPrice(55), '₦55');
  assert.equal(formatPrice(15000), '₦15,000');
});

test('Sunday dates return shorter Sunday slot list', () => {
  // 2026-12-20 is a Sunday
  assert.deepEqual(getTimeSlotsForDate('2026-12-20'), SUNDAY_SLOTS);
  // 2026-12-21 is a Monday
  assert.deepEqual(getTimeSlotsForDate('2026-12-21'), WEEKDAY_SLOTS);
});

test('validateBookingForm rejects empty inputs and past dates', () => {
  const errors = validateBookingForm(
    {
      fullName: '',
      phone: '123',
      email: 'bad',
      serviceId: 'hair-styling',
      treatmentId: 'non-existent',
      date: '2026-01-01',
      timeSlot: '09:00 AM',
      stylist: '',
      notes: '',
    },
    '2026-12-19'
  );

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.treatmentId);
  assert.ok(errors.date);
});

test('validateBookingForm accepts valid complete submission', () => {
  const errors = validateBookingForm(
    {
      fullName: 'Amaka Okafor',
      phone: '07034533489',
      email: 'amaka@example.com',
      serviceId: 'shaving',
      treatmentId: 'hot-towel-shave',
      date: '2026-12-21',
      timeSlot: '10:00 AM',
      stylist: 'Tunde — Master Barber',
      notes: 'Sensitive skin',
    },
    '2026-12-19'
  );

  assert.deepEqual(errors, {});
});

test('createSavedBooking and buildBookingMailto include studio email and details', () => {
  const ref = generateBookingRef(421);
  assert.equal(ref, 'SG-1421');

  const booking = createSavedBooking(
    {
      fullName: 'David Mensah',
      phone: '07034533489',
      email: 'david@example.com',
      serviceId: 'shaving',
      treatmentId: 'hot-towel-shave',
      date: '2026-12-21',
      timeSlot: '11:00 AM',
      stylist: 'Tunde — Master Barber',
      notes: 'Trim beard slightly',
    },
    ref
  );

  assert.equal(booking.serviceName, 'Shaving & Grooming');
  assert.equal(booking.estimatedPrice, 4000);

  const mailto = buildBookingMailto(booking);
  assert.ok(mailto.startsWith('mailto:saloonglow@gmail.com?'));
  assert.ok(mailto.includes('SG-1421'));
  assert.ok(mailto.includes('Hot%20Towel'));
});
