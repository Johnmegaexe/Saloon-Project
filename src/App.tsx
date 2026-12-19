import { useCallback, useEffect, useState } from 'react';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServicePage } from './components/ServicePage';
import { SALON_INFO, SERVICE_CATEGORIES } from './data/salon';
import type { RouteState } from './types';
import { parseRoute } from './utils/router';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.hash) : { page: 'home' }
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const pageTitleMap: Record<RouteState['page'], string> = {
      home: `${SALON_INFO.name} — Hair Styling, Shaving & Beauty Studio`,
      'hair-styling': `Hair Styling — ${SALON_INFO.name}`,
      shaving: `Shaving & Grooming — ${SALON_INFO.name}`,
      beauty: `Beauty & Skincare — ${SALON_INFO.name}`,
      'nails-brows': `Nails & Brows — ${SALON_INFO.name}`,
      contact: `Contact & Book Appointment — ${SALON_INFO.name}`,
    };
    document.title = pageTitleMap[route.page];
  }, [route.page]);

  const navigate = useCallback((hash: string) => {
    if (window.location.hash === hash) {
      setRoute(parseRoute(hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = hash;
  }, []);

  const activeService = SERVICE_CATEGORIES.find((item) => item.id === route.page);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAFF] text-[#0D1B35]">
      <Header currentPage={route.page} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {activeService && (
          <ServicePage service={activeService} onNavigate={navigate} />
        )}
        {route.page === 'contact' && (
          <ContactPage
            preselectedService={route.preselectedService}
            preselectedTreatment={route.preselectedTreatment}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
