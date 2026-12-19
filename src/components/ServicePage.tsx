import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salon';
import type { ServiceCategory } from '../types';
import { formatDuration, formatPrice } from '../utils/booking';
import { buildBookingHash, buildRouteHash } from '../utils/router';
import { ServiceIllustration } from './AnimatedIllustrations';
import { SalonImage } from './SalonImage';

interface ServicePageProps {
  service: ServiceCategory;
  onNavigate: (hash: string) => void;
}

export function ServicePage({ service, onNavigate }: ServicePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const otherServices = SERVICE_CATEGORIES.filter((item) => item.id !== service.id);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <div className="bg-[#F6FAFF]">
      {/* Service Hero Split */}
      <section className="bg-white border-b border-[#D9E6F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-20">
          <a
            href="#/"
            onClick={(e) => handleLink(e, '#/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5F7C] hover:text-[#1463FF] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-[#1463FF]">
                {service.name} · From {formatPrice(service.startingPrice)}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#0D1B35] leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
              >
                {service.headline}
              </h1>
              <p className="text-base leading-relaxed text-[#4B5F7C]">
                {service.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={buildBookingHash(service.id)}
                  onClick={(e) => handleLink(e, buildBookingHash(service.id))}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book {service.navLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SALON_INFO.phoneHref}
                  className="text-sm font-semibold text-[#103EA5] hover:text-[#1463FF] tabular-nums whitespace-nowrap"
                >
                  Call {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#DBEAFE]">
                <SalonImage
                  src={service.heroImage}
                  alt={service.heroAlt}
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle={service.name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Menu + Animated Illustration Spotlight */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Treatment list */}
          <div className="lg:col-span-8">
            <div className="mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1B35] tracking-tight">
                Treatment menu &amp; pricing
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4B5F7C]">
                Select any treatment below to pre-fill your appointment request.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#D9E6F6] divide-y divide-[#E6EEF9]">
              {service.treatments.map((treatment) => {
                const bookingHash = buildBookingHash(service.id, treatment.id);
                return (
                  <div
                    key={treatment.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F6FAFF] transition-colors"
                  >
                    <div className="space-y-1.5 max-w-lg">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="font-display text-lg font-semibold text-[#0D1B35]">
                          {treatment.name}
                        </h3>
                        {treatment.popular && (
                          <span className="text-xs font-semibold text-[#1463FF]">
                            · Guest favorite
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#4B5F7C] leading-relaxed">
                        {treatment.description}
                      </p>
                      <p className="text-xs font-medium text-[#4B5F7C] tabular-nums">
                        {formatDuration(treatment.durationMin)}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                      <p className="font-display text-xl font-bold text-[#0D1B35] tabular-nums">
                        {formatPrice(treatment.price)}
                      </p>
                      <a
                        href={bookingHash}
                        onClick={(e) => handleLink(e, bookingHash)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#EFF6FF] text-[#1463FF] hover:bg-[#1463FF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Book</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right sidebar: Animated Illustration + Care Tips */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#0F4FD4] to-[#1E7DFF] text-white p-6 sm:p-7">
              <div className="rounded-xl bg-white/12 p-4 mb-5 flex items-center justify-center">
                <ServiceIllustration
                  serviceId={service.id}
                  variant="dark"
                  className="w-full h-44 max-w-[240px]"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                What is included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAF3FF]">
                {service.highlights.map((item) => (
                  <li key={item} className="pb-2.5 border-b border-white/15 last:border-b-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#D9E6F6] p-6">
              <h3 className="font-display text-lg font-bold text-[#0D1B35]">
                Simple aftercare tips
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#4B5F7C] leading-relaxed">
                {service.careTips.map((tip) => (
                  <li key={tip} className="pb-3 border-b border-[#E6EEF9] last:border-b-0 last:pb-0">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* What to Expect (3 Steps) */}
      <section className="bg-[#EFF6FF] border-y border-[#D9E6F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1B35] tracking-tight mb-10">
            What to expect during your visit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.steps.map((step) => (
              <div key={step.number} className="space-y-2.5">
                <p className="font-mono text-sm font-medium text-[#1463FF] tabular-nums">
                  {step.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0D1B35]">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5F7C] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1B35] tracking-tight mb-8">
          Common questions
        </h2>
        <div className="divide-y divide-[#D9E6F6] border-y border-[#D9E6F6]">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-lg font-semibold text-[#0D1B35] group-hover:text-[#1463FF] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1463FF] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-[#4B5F7C] leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-white border-t border-[#D9E6F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-display text-2xl font-bold text-[#0D1B35] tracking-tight mb-8">
            Explore our other services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => {
              const otherHash = buildRouteHash(other.id);
              return (
                <a
                  key={other.id}
                  href={otherHash}
                  onClick={(e) => handleLink(e, otherHash)}
                  className="group rounded-2xl border border-[#D9E6F6] p-6 bg-[#F6FAFF] hover:bg-white hover:border-[#8EC1FF] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="h-32 mb-4 flex items-center justify-center rounded-xl bg-white p-2">
                      <ServiceIllustration
                        serviceId={other.id}
                        className="w-full h-full max-w-[180px]"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0D1B35] group-hover:text-[#1463FF] transition-colors">
                      {other.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B5F7C] leading-relaxed">
                      {other.tagline}
                    </p>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#1463FF] inline-flex items-center gap-1.5">
                    <span>From {formatPrice(other.startingPrice)}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
