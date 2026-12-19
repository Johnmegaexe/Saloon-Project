import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salon';
import type {
  BookingFormData,
  BookingFormErrors,
  SavedBooking,
  ServiceCategory,
  ServiceId,
  TreatmentItem,
} from '../types';

export const STORAGE_KEY = 'saloon_glow_bookings_v1';

export const WEEKDAY_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export const SUNDAY_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '04:45 PM',
];

export function getServiceById(serviceId: ServiceId): ServiceCategory {
  return SERVICE_CATEGORIES.find((item) => item.id === serviceId) ?? SERVICE_CATEGORIES[0];
}

export function getTreatmentById(serviceId: ServiceId, treatmentId: string): TreatmentItem | undefined {
  const category = SERVICE_CATEGORIES.find((item) => item.id === serviceId);
  if (!category) return undefined;
  return category.treatments.find((item) => item.id === treatmentId);
}

export function formatPrice(price: number): string {
  return `${SALON_INFO.currencySymbol}${price.toLocaleString('en-NG')}`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} hr` : `${hrs} hr ${rem} min`;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTimeSlotsForDate(dateIso: string): string[] {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return WEEKDAY_SLOTS;
  }
  const [y, m, d] = dateIso.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  if (dateObj.getDay() === 0) {
    return SUNDAY_SLOTS;
  }
  return WEEKDAY_SLOTS;
}

export function formatDateDisplay(dateIso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return dateIso;
  const [y, m, d] = dateIso.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  if (!/^[+\d\s()-]+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateBookingForm(
  form: BookingFormData,
  todayIso: string = getTodayIsoDate()
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Please enter a phone number so we can confirm your slot.';
  } else if (!isValidPhone(form.phone)) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }

  const category = SERVICE_CATEGORIES.find((s) => s.id === form.serviceId);
  if (!category) {
    errors.serviceId = 'Please choose a service category.';
  } else if (!category.treatments.some((t) => t.id === form.treatmentId)) {
    errors.treatmentId = 'Please select a specific treatment.';
  }

  if (!form.date.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
    errors.date = 'Please pick your preferred appointment date.';
  } else if (form.date < todayIso) {
    errors.date = 'Please choose today or an upcoming date.';
  }

  const allowedSlots = getTimeSlotsForDate(form.date);
  if (!form.timeSlot.trim() || !allowedSlots.includes(form.timeSlot)) {
    errors.timeSlot = 'Please select an available time slot.';
  }

  return errors;
}

export function generateBookingRef(randomSeed?: number): string {
  const num =
    typeof randomSeed === 'number'
      ? Math.floor(Math.abs(randomSeed) % 9000) + 1000
      : Math.floor(Math.random() * 9000) + 1000;
  return `SG-${num}`;
}

export function createSavedBooking(form: BookingFormData, refCode?: string): SavedBooking {
  const service = getServiceById(form.serviceId);
  const treatment = getTreatmentById(form.serviceId, form.treatmentId) ?? service.treatments[0];
  return {
    fullName: form.fullName.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    serviceId: service.id,
    treatmentId: treatment.id,
    date: form.date,
    timeSlot: form.timeSlot,
    stylist: form.stylist || SALON_INFO.stylists[0],
    notes: form.notes.trim(),
    refCode: refCode ?? generateBookingRef(),
    serviceName: service.name,
    treatmentName: treatment.name,
    estimatedPrice: treatment.price,
    durationMin: treatment.durationMin,
    createdAt: new Date().toISOString(),
  };
}

export function buildBookingMailto(booking: SavedBooking): string {
  const subject = `Appointment Request ${booking.refCode} — ${booking.treatmentName}`;
  const lines = [
    `Hello ${SALON_INFO.name},`,
    '',
    `I would like to confirm my appointment request:`,
    `Reference: ${booking.refCode}`,
    `Name: ${booking.fullName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Service: ${booking.serviceName} — ${booking.treatmentName} (${formatPrice(booking.estimatedPrice)}, ${formatDuration(booking.durationMin)})`,
    `Preferred Date: ${formatDateDisplay(booking.date)} at ${booking.timeSlot}`,
    `Specialist: ${booking.stylist}`,
  ];
  if (booking.notes) {
    lines.push(`Notes: ${booking.notes}`);
  }
  lines.push('', 'Thank you!');

  return `mailto:${SALON_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function loadSavedBookings(): SavedBooking[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedBooking =>
        Boolean(item) &&
        typeof item.refCode === 'string' &&
        typeof item.fullName === 'string' &&
        typeof item.treatmentName === 'string'
    );
  } catch {
    return [];
  }
}

export function persistSavedBookings(bookings: SavedBooking[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
