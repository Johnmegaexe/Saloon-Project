import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salon';
import type { PageRoute } from '../types';
import { buildRouteHash } from '../utils/router';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (hash: string) => void;
}

const NAV_ITEMS: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'hair-styling', label: 'Hair Styling' },
  { page: 'shaving', label: 'Shaving' },
  { page: 'beauty', label: 'Beauty' },
  { page: 'nails-brows', label: 'Nails & Brows' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D9E6F6]">
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '#/')}
          className="font-display text-xl font-bold tracking-tight text-[#0D1B35] hover:text-[#1463FF] transition-colors whitespace-nowrap shrink-0"
        >
          {SALON_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            const hash = buildRouteHash(item.page);
            return (
              <a
                key={item.page}
                href={hash}
                onClick={(e) => handleLinkClick(e, hash)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#1463FF]'
                    : 'text-[#4B5F7C] hover:text-[#0D1B35]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-0.5 bg-[#1463FF] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/contact"
            onClick={(e) => handleLinkClick(e, '#/contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              currentPage === 'contact'
                ? 'bg-[#0F4FD4] text-white'
                : 'bg-[#1463FF] text-white hover:bg-[#0F4FD4]'
            }`}
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0D1B35] hover:bg-[#EFF6FF] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-[#D9E6F6] px-4 py-4 shadow-sm"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.page;
              const hash = buildRouteHash(item.page);
              return (
                <a
                  key={item.page}
                  href={hash}
                  onClick={(e) => handleLinkClick(e, hash)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1463FF]'
                      : 'text-[#0D1B35] hover:bg-[#F6FAFF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#D9E6F6]">
              <a
                href="#/contact"
                onClick={(e) => handleLinkClick(e, '#/contact')}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold rounded-lg bg-[#1463FF] text-white hover:bg-[#0F4FD4] transition-colors whitespace-nowrap"
              >
                Book Now &amp; Contact
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
