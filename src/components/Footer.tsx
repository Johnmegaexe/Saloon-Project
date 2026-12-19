import { Mail, Phone, Clock } from 'lucide-react';
import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salon';
import { buildRouteHash } from '../utils/router';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <footer className="bg-[#0B1F4D] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#/"
              onClick={(e) => handleLinkClick(e, '#/')}
              className="font-display text-2xl font-bold tracking-tight text-white inline-block"
            >
              {SALON_INFO.name}
            </a>
            <p className="text-sm leading-relaxed text-[#C9DCFA] max-w-xs">
              Hair styling, hot towel shaving, soothing facials, and nail &amp; brow care in a bright, welcoming blue lounge.
            </p>
          </div>

          {/* Services column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-base font-semibold text-white">Services</h2>
            <ul className="space-y-2.5 text-sm text-[#C9DCFA]">
              {SERVICE_CATEGORIES.map((service) => {
                const hash = buildRouteHash(service.id);
                return (
                  <li key={service.id}>
                    <a
                      href={hash}
                      onClick={(e) => handleLinkClick(e, hash)}
                      className="hover:text-white transition-colors"
                    >
                      {service.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Studio links column */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-display text-base font-semibold text-white">Studio</h2>
            <ul className="space-y-2.5 text-sm text-[#C9DCFA]">
              <li>
                <a
                  href="#/"
                  onClick={(e) => handleLinkClick(e, '#/')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => handleLinkClick(e, '#/contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Book
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-base font-semibold text-white">Get in Touch</h2>
            <ul className="space-y-3 text-sm text-[#C9DCFA]">
              <li>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>{SALON_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5">
                  <p>{SALON_INFO.hoursSummary}</p>
                  <p>{SALON_INFO.sundayHours}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8C4F0]">
          <p>&copy; {new Date().getFullYear()} {SALON_INFO.name}. All rights reserved.</p>
          <p>
            Call{' '}
            <a href={SALON_INFO.phoneHref} className="text-white hover:underline tabular-nums">
              {SALON_INFO.phoneDisplay}
            </a>{' '}
            · Email{' '}
            <a href={SALON_INFO.emailHref} className="text-white hover:underline">
              {SALON_INFO.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
