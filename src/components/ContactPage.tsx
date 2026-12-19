import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Clock, Mail, Phone, Trash2 } from 'lucide-react';
import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salon';
import type {
  BookingFormData,
  BookingFormErrors,
  SavedBooking,
  ServiceId,
} from '../types';
import {
  buildBookingMailto,
  createSavedBooking,
  formatDateDisplay,
  formatDuration,
  formatPrice,
  getServiceById,
  getTimeSlotsForDate,
  getTodayIsoDate,
  loadSavedBookings,
  persistSavedBookings,
  validateBookingForm,
} from '../utils/booking';

interface ContactPageProps {
  preselectedService?: ServiceId;
  preselectedTreatment?: string;
}

function getInitialForm(
  preselectedService?: ServiceId,
  preselectedTreatment?: string
): BookingFormData {
  const serviceId: ServiceId = preselectedService ?? 'hair-styling';
  const service = getServiceById(serviceId);
  const treatmentId =
    preselectedTreatment && service.treatments.some((t) => t.id === preselectedTreatment)
      ? preselectedTreatment
      : service.treatments[0].id;

  const today = getTodayIsoDate();
  const slots = getTimeSlotsForDate(today);

  return {
    fullName: '',
    phone: '',
    email: '',
    serviceId,
    treatmentId,
    date: today,
    timeSlot: slots[1] ?? slots[0],
    stylist: SALON_INFO.stylists[0],
    notes: '',
  };
}

export function ContactPage({
  preselectedService,
  preselectedTreatment,
}: ContactPageProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const [form, setForm] = useState<BookingFormData>(() =>
    getInitialForm(preselectedService, preselectedTreatment)
  );
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() =>
    loadSavedBookings()
  );

  useEffect(() => {
    if (!preselectedService) return;
    const service = getServiceById(preselectedService);
    const matchedTreatment =
      preselectedTreatment && service.treatments.some((t) => t.id === preselectedTreatment)
        ? preselectedTreatment
        : service.treatments[0].id;

    setForm((prev) => ({
      ...prev,
      serviceId: service.id,
      treatmentId: matchedTreatment,
    }));
    setConfirmedBooking(null);
    setErrors((prev) => ({ ...prev, serviceId: undefined, treatmentId: undefined }));
  }, [preselectedService, preselectedTreatment]);

  const activeService = useMemo(() => getServiceById(form.serviceId), [form.serviceId]);
  const activeTreatment = useMemo(
    () =>
      activeService.treatments.find((t) => t.id === form.treatmentId) ??
      activeService.treatments[0],
    [activeService, form.treatmentId]
  );
  const availableSlots = useMemo(() => getTimeSlotsForDate(form.date), [form.date]);

  const handleServiceChange = (serviceId: ServiceId) => {
    const nextService = getServiceById(serviceId);
    setForm((prev) => ({
      ...prev,
      serviceId,
      treatmentId: nextService.treatments[0].id,
    }));
    setErrors((prev) => ({ ...prev, serviceId: undefined, treatmentId: undefined }));
  };

  const handleDateChange = (nextDate: string) => {
    const nextSlots = getTimeSlotsForDate(nextDate);
    setForm((prev) => ({
      ...prev,
      date: nextDate,
      timeSlot: nextSlots.includes(prev.timeSlot) ? prev.timeSlot : nextSlots[0],
    }));
    setErrors((prev) => ({ ...prev, date: undefined, timeSlot: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setConfirmedBooking(null);
      const firstInvalidId = validationErrors.fullName
        ? 'booking-name'
        : validationErrors.phone
          ? 'booking-phone'
          : validationErrors.email
            ? 'booking-email'
            : validationErrors.date
              ? 'booking-date'
              : undefined;
      if (firstInvalidId) {
        const el = document.getElementById(firstInvalidId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el?.focus({ preventScroll: true });
      }
      return;
    }

    const booking = createSavedBooking(form);
    const updated = [booking, ...savedBookings];
    setSavedBookings(updated);
    persistSavedBookings(updated);
    setConfirmedBooking(booking);
    setErrors({});
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setForm(getInitialForm(form.serviceId, form.treatmentId));
    setErrors({});
  };

  const handleRemoveBooking = (refCode: string) => {
    const updated = savedBookings.filter((item) => item.refCode !== refCode);
    setSavedBookings(updated);
    persistSavedBookings(updated);
    if (confirmedBooking?.refCode === refCode) {
      setConfirmedBooking(null);
    }
  };

  const inputBaseClass =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0D1B35] placeholder:text-[#7D91AD] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1463FF]/25 focus:border-[#1463FF]';

  return (
    <div className="bg-[#F6FAFF] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#1463FF]">
            Contact &amp; Appointment Booking
          </p>
          <h1
            className="font-display font-bold text-[#0D1B35] tracking-tight mt-2"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)', textWrap: 'balance' }}
          >
            Book your chair at {SALON_INFO.name}
          </h1>
          <p className="mt-3 text-base text-[#4B5F7C] leading-relaxed">
            Fill out the form below to request your preferred date and treatment. You can also call or email us directly any time during opening hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Booking Form / Confirmation Card */}
          <div className="lg:col-span-8">
            {confirmedBooking ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white rounded-2xl border border-[#8EC1FF] p-6 sm:p-10 space-y-6 anim-fade-up"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#1463FF] flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1463FF]">
                      Appointment request saved
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1B35] mt-1">
                      We look forward to seeing you, {confirmedBooking.fullName}!
                    </h2>
                    <p className="text-sm text-[#4B5F7C] mt-2">
                      Reference code:{' '}
                      <span className="font-mono font-medium text-[#0D1B35]">
                        {confirmedBooking.refCode}
                      </span>
                      . Your request is saved on this device. Send it to our inbox below if you would like an email copy.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F6FAFF] border border-[#D9E6F6] p-5 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Service</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5">
                      {confirmedBooking.serviceName} — {confirmedBooking.treatmentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Date &amp; time</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5 tabular-nums">
                      {formatDateDisplay(confirmedBooking.date)} at {confirmedBooking.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Estimate &amp; duration</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5 tabular-nums">
                      {formatPrice(confirmedBooking.estimatedPrice)} ·{' '}
                      {formatDuration(confirmedBooking.durationMin)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Specialist</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5">
                      {confirmedBooking.stylist}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Contact phone</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5 tabular-nums">
                      {confirmedBooking.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#4B5F7C]">Email</dt>
                    <dd className="font-semibold text-[#0D1B35] mt-0.5 break-all">
                      {confirmedBooking.email}
                    </dd>
                  </div>
                  {confirmedBooking.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#4B5F7C]">Notes</dt>
                      <dd className="text-[#0D1B35] mt-0.5">{confirmedBooking.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={buildBookingMailto(confirmedBooking)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email this request to studio</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleBookAnother}
                    className="px-5 py-3 text-sm font-semibold rounded-lg border border-[#CBDDF5] bg-white text-[#0D1B35] hover:bg-[#EFF6FF] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book another appointment
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Appointment booking form"
                className="bg-white rounded-2xl border border-[#D9E6F6] p-6 sm:p-8 space-y-6"
              >
                <h2 className="font-display text-2xl font-bold text-[#0D1B35]">
                  Appointment details
                </h2>

                {/* Contact Info Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Full name <span className="text-[#1463FF]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Chidinma Bello"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-[#C81E1E]' : 'border-[#CBDDF5]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-name" role="alert" className="text-xs font-medium text-[#B91C1C] mt-1.5">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Phone number <span className="text-[#1463FF]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 07034533489"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.phone ? 'border-[#C81E1E]' : 'border-[#CBDDF5]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="text-xs font-medium text-[#B91C1C] mt-1.5">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Email address <span className="text-[#1463FF]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#C81E1E]' : 'border-[#CBDDF5]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="text-xs font-medium text-[#B91C1C] mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service & Treatment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E6EEF9]">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Service category <span className="text-[#1463FF]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="serviceId"
                      value={form.serviceId}
                      onChange={(e) => handleServiceChange(e.target.value as ServiceId)}
                      className={`${inputBaseClass} border-[#CBDDF5]`}
                    >
                      {SERVICE_CATEGORIES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Treatment <span className="text-[#1463FF]">*</span>
                    </label>
                    <select
                      id="booking-treatment"
                      name="treatmentId"
                      value={form.treatmentId}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, treatmentId: e.target.value }))
                      }
                      className={`${inputBaseClass} border-[#CBDDF5]`}
                    >
                      {activeService.treatments.map((treatment) => (
                        <option key={treatment.id} value={treatment.id}>
                          {treatment.name} ({formatPrice(treatment.price)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Preferred date <span className="text-[#1463FF]">*</span>
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      value={form.date}
                      onChange={(e) => handleDateChange(e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'error-date' : undefined}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.date ? 'border-[#C81E1E]' : 'border-[#CBDDF5]'
                      }`}
                    />
                    {errors.date && (
                      <p id="error-date" role="alert" className="text-xs font-medium text-[#B91C1C] mt-1.5">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                    >
                      Preferred specialist
                    </label>
                    <select
                      id="booking-stylist"
                      name="stylist"
                      value={form.stylist}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, stylist: e.target.value }))
                      }
                      className={`${inputBaseClass} border-[#CBDDF5]`}
                    >
                      {SALON_INFO.stylists.map((stylist) => (
                        <option key={stylist} value={stylist}>
                          {stylist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slot Selector */}
                <fieldset className="space-y-2.5">
                  <legend className="text-sm font-semibold text-[#0D1B35]">
                    Preferred time slot <span className="text-[#1463FF]">*</span>
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {availableSlots.map((slot) => {
                      const active = form.timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, timeSlot: slot }));
                            if (errors.timeSlot) {
                              setErrors((prev) => ({ ...prev, timeSlot: undefined }));
                            }
                          }}
                          aria-pressed={active}
                          className={`px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors tabular-nums whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#1463FF] border-[#1463FF] text-white'
                              : 'bg-white border-[#CBDDF5] text-[#0D1B35] hover:border-[#8EC1FF] hover:bg-[#EFF6FF]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {errors.timeSlot}
                    </p>
                  )}
                </fieldset>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#0D1B35] mb-1.5"
                  >
                    Hair notes or special requests <span className="font-normal text-[#4B5F7C]">(optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Share allergies, style references, or if you'd like to pair two treatments..."
                    className={`${inputBaseClass} border-[#CBDDF5] resize-y`}
                  />
                </div>

                {/* Live estimate bar + Submit */}
                <div className="pt-5 border-t border-[#E6EEF9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#4B5F7C]">Selected treatment</p>
                    <p className="text-sm font-semibold text-[#0D1B35] tabular-nums">
                      {activeTreatment.name} · {formatPrice(activeTreatment.price)} ·{' '}
                      {formatDuration(activeTreatment.durationMin)}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3.5 text-sm font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}

            {/* Saved Bookings List (Persisted in localStorage) */}
            <section aria-labelledby="saved-bookings-heading" className="mt-10">
              <h2
                id="saved-bookings-heading"
                className="font-display text-xl font-bold text-[#0D1B35] mb-4"
              >
                Your saved booking requests ({savedBookings.length})
              </h2>

              {savedBookings.length === 0 ? (
                <p className="rounded-xl bg-white border border-[#D9E6F6] p-6 text-sm text-[#4B5F7C]">
                  You have no saved booking requests yet. Once you submit the form above, your appointment summary will appear right here.
                </p>
              ) : (
                <div className="space-y-3" data-testid="saved-bookings-list">
                  {savedBookings.map((booking) => (
                    <article
                      key={booking.refCode}
                      className="rounded-xl bg-white border border-[#D9E6F6] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#1463FF] tabular-nums">
                          <span className="font-mono">{booking.refCode}</span> · {booking.serviceName}
                        </p>
                        <h3 className="font-display font-semibold text-base text-[#0D1B35]">
                          {booking.treatmentName}
                        </h3>
                        <p className="text-sm text-[#4B5F7C] tabular-nums">
                          {formatDateDisplay(booking.date)} at {booking.timeSlot} ·{' '}
                          {formatPrice(booking.estimatedPrice)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={buildBookingMailto(booking)}
                          className="text-xs font-semibold text-[#1463FF] hover:text-[#0F4FD4] transition-colors whitespace-nowrap"
                        >
                          Email copy
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemoveBooking(booking.refCode)}
                          aria-label={`Cancel booking request ${booking.refCode} for ${booking.treatmentName}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#D9E6F6] text-[#4B5F7C] hover:border-[#F87171] hover:text-[#B91C1C] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#0F4FD4] to-[#1E7DFF] text-white p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Speak with us directly
                </h2>
                <p className="mt-2 text-sm text-[#DCEBFF] leading-relaxed">
                  Prefer to book over the phone or ask about a custom hair style, group booking, or bridal prep? We are happy to help.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/20">
                <a
                  href={SALON_INFO.phoneHref}
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-5 h-5 text-[#93C5FD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#C9DCFA]">Phone number</p>
                    <p className="font-display text-xl font-bold text-white group-hover:underline tabular-nums">
                      {SALON_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SALON_INFO.emailHref}
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-5 h-5 text-[#93C5FD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#C9DCFA]">Email address</p>
                    <p className="font-display text-base font-bold text-white group-hover:underline break-all">
                      {SALON_INFO.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#D9E6F6] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0D1B35]">
                <Clock className="w-5 h-5 text-[#1463FF]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">Opening hours</h3>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E6EEF9]">
                  <dt className="text-[#4B5F7C]">Monday – Saturday</dt>
                  <dd className="font-semibold text-[#0D1B35] tabular-nums">8:30 AM – 8:00 PM</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#4B5F7C]">Sunday</dt>
                  <dd className="font-semibold text-[#0D1B35] tabular-nums">11:00 AM – 6:00 PM</dd>
                </div>
              </dl>
              <p className="text-xs text-[#4B5F7C] leading-relaxed pt-2 border-t border-[#E6EEF9]">
                Need to reschedule or running late? Call{' '}
                <a href={SALON_INFO.phoneHref} className="font-semibold text-[#1463FF] hover:underline tabular-nums">
                  {SALON_INFO.phoneDisplay}
                </a>{' '}
                at least 2 hours before your visit and we will gladly shift your slot.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
