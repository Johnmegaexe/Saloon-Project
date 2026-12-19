import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Mail, Phone, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  IMAGES,
  SALON_INFO,
  SERVICE_CATEGORIES,
  TESTIMONIALS,
} from '../data/salon';
import type { GalleryPhoto, ServiceId } from '../types';
import { formatPrice } from '../utils/booking';
import { buildBookingHash, buildRouteHash } from '../utils/router';
import { HeroAccentRibbon, ServiceIllustration } from './AnimatedIllustrations';
import { SalonImage } from './SalonImage';

interface HomePageProps {
  onNavigate: (hash: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [spotlightId, setSpotlightId] = useState<ServiceId>('hair-styling');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeSpotlight =
    SERVICE_CATEGORIES.find((item) => item.id === spotlightId) ?? SERVICE_CATEGORIES[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPhoto) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <div className="bg-[#F6FAFF]">
      {/* 1. Hero Section — Split 2-column with items-stretch */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#1463FF]">
                Hair styling · Classic shaving · Beauty care
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#0D1B35] leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.25rem)', textWrap: 'balance' }}
              >
                Fresh cuts, clean shaves, and radiant beauty care.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#4B5F7C] max-w-md">
                Welcome to {SALON_INFO.name} — a bright, relaxing salon built for thoughtful hair styling, hot towel straight-razor shaves, soothing facials, and polished nails.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#/contact"
                  onClick={(e) => handleLink(e, '#/contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#services-overview"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('services-overview')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#103EA5] hover:text-[#1463FF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore services</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#DBEAFE]">
                <SalonImage
                  src={IMAGES.heroSalon}
                  alt="Bright modern interior of Saloon Glow featuring plush royal blue velvet styling chairs and arched mirrors"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Saloon Glow Lounge"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animated blue wave divider */}
        <HeroAccentRibbon className="w-full h-12 sm:h-16 block" />
      </section>

      {/* Full-width Studio Details Bar below Hero */}
      <section aria-label="Studio contact details" className="bg-[#EFF6FF] border-b border-[#D9E6F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href={SALON_INFO.phoneHref}
              className="flex items-start gap-3 group"
            >
              <Phone className="w-5 h-5 text-[#1463FF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#4B5F7C]">Call or message</p>
                <p className="font-display font-semibold text-base text-[#0D1B35] group-hover:text-[#1463FF] transition-colors tabular-nums">
                  {SALON_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SALON_INFO.emailHref}
              className="flex items-start gap-3 group"
            >
              <Mail className="w-5 h-5 text-[#1463FF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#4B5F7C]">Email studio</p>
                <p className="font-display font-semibold text-base text-[#0D1B35] group-hover:text-[#1463FF] transition-colors break-all">
                  {SALON_INFO.email}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1463FF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#4B5F7C]">Monday to Saturday</p>
                <p className="font-display font-semibold text-base text-[#0D1B35] tabular-nums">
                  8:30 AM – 8:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1463FF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#4B5F7C]">Sunday hours</p>
                <p className="font-display font-semibold text-base text-[#0D1B35] tabular-nums">
                  11:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Services Asymmetric Bento Grid with Animated Illustrations */}
      <section id="services-overview" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <h2
              className="font-display font-bold text-[#0D1B35] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Our signature services
            </h2>
            <p className="mt-3 text-base text-[#4B5F7C] leading-relaxed">
              Every service has its own dedicated page with full pricing, treatment timing, what to expect, and easy appointment booking.
            </p>
          </div>
          <a
            href="#/contact"
            onClick={(e) => handleLink(e, '#/contact')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463FF] hover:text-[#0F4FD4] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book any treatment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((service, index) => {
            const isWide = index === 0 || index === 3;
            const serviceHash = buildRouteHash(service.id);
            return (
              <article
                key={service.id}
                className={`group rounded-2xl bg-white border border-[#D9E6F6] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#8EC1FF] ${
                  isWide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div
                  className={`flex-1 grid gap-6 items-center ${
                    isWide ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  <div className={isWide ? 'sm:col-span-7 space-y-3.5' : 'space-y-3'}>
                    <p className="text-xs font-medium text-[#4B5F7C] tabular-nums">
                      0{index + 1} · {service.treatments.length} treatments · From{' '}
                      {formatPrice(service.startingPrice)}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#0D1B35] tracking-tight">
                      {service.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4B5F7C] leading-relaxed">
                      {service.tagline}
                    </p>
                    {isWide && (
                      <ul className="pt-2 space-y-1.5 text-sm text-[#0D1B35]">
                        {service.treatments.slice(0, 2).map((t) => (
                          <li key={t.id} className="flex items-center justify-between gap-4 border-b border-[#EBF2FB] pb-1.5">
                            <span className="truncate">{t.name}</span>
                            <span className="font-semibold text-[#1463FF] tabular-nums shrink-0">
                              {formatPrice(t.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div
                    className={`rounded-xl bg-[#EFF6FF] p-3 flex items-center justify-center ${
                      isWide ? 'sm:col-span-5 h-48 sm:h-56' : 'h-48'
                    }`}
                  >
                    <ServiceIllustration
                      serviceId={service.id}
                      className="w-full h-full max-w-[240px]"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E6EEF9] flex items-center justify-between gap-3">
                  <a
                    href={serviceHash}
                    onClick={(e) => handleLink(e, serviceHash)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463FF] group-hover:text-[#0F4FD4] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View menu</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                  <a
                    href={buildBookingHash(service.id)}
                    onClick={(e) => handleLink(e, buildBookingHash(service.id))}
                    className="text-sm font-medium text-[#4B5F7C] hover:text-[#0D1B35] transition-colors whitespace-nowrap shrink-0"
                  >
                    Book now
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Vibrant Blue Interactive Animated Showcase Band */}
      <section className="bg-gradient-to-br from-[#0F4FD4] via-[#1463FF] to-[#1E7DFF] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
            <div className="max-w-lg">
              <h2
                className="font-display font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)', textWrap: 'balance' }}
              >
                See what makes every visit feel effortless
              </h2>
              <p className="mt-2 text-base text-[#DCEBFF]">
                Pick a service to preview our signature approach and jump straight into booking.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Service showcase selector"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 rounded-xl bg-white/15 backdrop-blur-sm self-start lg:self-auto shrink-0"
            >
              {SERVICE_CATEGORIES.map((service) => {
                const isActive = service.id === spotlightId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSpotlightId(service.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0F4FD4]'
                        : 'text-white hover:bg-white/15'
                    }`}
                  >
                    {service.navLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeSpotlight.id}
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center anim-fade-up"
          >
            <div className="lg:col-span-5 rounded-2xl bg-white/12 p-6 sm:p-8 flex items-center justify-center min-h-[260px]">
              <ServiceIllustration
                serviceId={activeSpotlight.id}
                variant="dark"
                className="w-full h-56 sm:h-64 max-w-[320px]"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#C9DCFA]">
                  {activeSpotlight.name} · Starting at {formatPrice(activeSpotlight.startingPrice)}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2 tracking-tight">
                  {activeSpotlight.headline}
                </h3>
                <p className="mt-3 text-base text-[#E6F1FF] leading-relaxed max-w-2xl">
                  {activeSpotlight.description}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#F0F7FF]">
                {activeSpotlight.highlights.map((highlight) => (
                  <li key={highlight} className="pb-2 border-b border-white/15">
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildRouteHash(activeSpotlight.id)}
                  onClick={(e) => handleLink(e, buildRouteHash(activeSpotlight.id))}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-white text-[#0F4FD4] hover:bg-[#EFF6FF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View {activeSpotlight.name} menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildBookingHash(activeSpotlight.id)}
                  onClick={(e) => handleLink(e, buildBookingHash(activeSpotlight.id))}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-white hover:text-[#DCEBFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book {activeSpotlight.navLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Inside Saloon Glow Photo Gallery */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-xl mb-10">
          <h2
            className="font-display font-bold text-[#0D1B35] tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            Inside Saloon Glow
          </h2>
          <p className="mt-3 text-base text-[#4B5F7C] leading-relaxed">
            A quick look around our sunlit chairs, barber corner, calm facial suite, and nail bar. Select any photo to view it larger.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View larger photo: ${photo.caption}`}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-[#D9E6F6] hover:border-[#8EC1FF] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#1463FF]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#DBEAFE]">
                <SalonImage
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  fallbackTitle={photo.area}
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#1463FF]">{photo.area}</p>
                  <p className="text-sm font-semibold text-[#0D1B35] mt-0.5">{photo.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Client Testimonials + Closing CTA */}
      <section className="bg-white border-t border-[#D9E6F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-xl mb-10">
            <h2
              className="font-display font-bold text-[#0D1B35] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', textWrap: 'balance' }}
            >
              Kind words from returning guests
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between pb-6 border-b border-[#D9E6F6] md:border-b-0 md:pb-0"
              >
                <blockquote className="text-base leading-relaxed text-[#0D1B35]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-[#E6EEF9] text-sm">
                  <span className="font-semibold text-[#0D1B35]">{item.name}</span>
                  <span aria-hidden="true" className="mx-2 text-[#8EA6C8]">·</span>
                  <span className="text-[#4B5F7C]">{item.service}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-[#EFF6FF] border border-[#CBE0FC] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1B35] tracking-tight">
                Ready for your next appointment?
              </h3>
              <p className="mt-2 text-base text-[#4B5F7C]">
                Reserve your spot online in under a minute, or reach us directly on{' '}
                <a href={SALON_INFO.phoneHref} className="font-semibold text-[#1463FF] hover:underline tabular-nums">
                  {SALON_INFO.phoneDisplay}
                </a>{' '}
                and{' '}
                <a href={SALON_INFO.emailHref} className="font-semibold text-[#1463FF] hover:underline">
                  {SALON_INFO.email}
                </a>
                .
              </p>
            </div>
            <a
              href="#/contact"
              onClick={(e) => handleLink(e, '#/contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Go to Contact &amp; Booking</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedPhoto(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedPhoto(null);
        }}
        aria-label={selectedPhoto?.caption ?? 'Salon gallery photo'}
        className="backdrop:bg-[#0B1F4D]/75 bg-transparent p-4 max-w-4xl w-full m-auto rounded-2xl"
      >
        {selectedPhoto && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative bg-[#DBEAFE] max-h-[72vh] overflow-hidden">
              <SalonImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="w-full h-full max-h-[72vh] object-cover"
                fallbackTitle={selectedPhoto.area}
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0D1B35] hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#1463FF]">{selectedPhoto.area}</p>
                <p className="font-display font-semibold text-lg text-[#0D1B35]">
                  {selectedPhoto.caption}
                </p>
              </div>
              {selectedPhoto.route !== 'home' && (
                <a
                  href={buildRouteHash(selectedPhoto.route)}
                  onClick={(e) => {
                    setSelectedPhoto(null);
                    handleLink(e, buildRouteHash(selectedPhoto.route));
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1463FF] hover:text-[#0F4FD4] whitespace-nowrap"
                >
                  <span>Visit {selectedPhoto.area}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
