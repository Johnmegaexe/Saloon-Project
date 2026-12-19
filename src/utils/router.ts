import { SERVICE_CATEGORIES } from '../data/salon';
import type { PageRoute, RouteState, ServiceId } from '../types';

const VALID_PAGES: PageRoute[] = [
  'home',
  'hair-styling',
  'shaving',
  'beauty',
  'nails-brows',
  'contact',
];

const VALID_SERVICE_IDS: ServiceId[] = [
  'hair-styling',
  'shaving',
  'beauty',
  'nails-brows',
];

export function parseRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '');
  const [rawPath = '', rawQuery = ''] = cleaned.split('?');
  const normalizedPath = rawPath.trim().toLowerCase();

  const page: PageRoute =
    normalizedPath === '' || normalizedPath === 'home'
      ? 'home'
      : VALID_PAGES.includes(normalizedPath as PageRoute)
        ? (normalizedPath as PageRoute)
        : 'home';

  if (page !== 'contact' || !rawQuery) {
    return { page };
  }

  const params = new URLSearchParams(rawQuery);
  const svcParam = params.get('service');
  const trtParam = params.get('treatment');

  const preselectedService =
    svcParam && VALID_SERVICE_IDS.includes(svcParam as ServiceId)
      ? (svcParam as ServiceId)
      : undefined;

  let preselectedTreatment: string | undefined;
  if (preselectedService && trtParam) {
    const category = SERVICE_CATEGORIES.find((item) => item.id === preselectedService);
    if (category && category.treatments.some((t) => t.id === trtParam)) {
      preselectedTreatment = trtParam;
    }
  }

  return {
    page,
    preselectedService,
    preselectedTreatment,
  };
}

export function buildRouteHash(page: PageRoute): string {
  return page === 'home' ? '#/' : `#/${page}`;
}

export function buildBookingHash(serviceId?: ServiceId, treatmentId?: string): string {
  if (!serviceId) return '#/contact';
  const params = new URLSearchParams({ service: serviceId });
  if (treatmentId) {
    params.set('treatment', treatmentId);
  }
  return `#/contact?${params.toString()}`;
}
