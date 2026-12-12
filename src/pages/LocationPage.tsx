import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Building2,
  Compass,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Info,
  Loader2,
  Navigation,
  ShoppingBag,
  TrainFront,
  Utensils,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang } from '../types/cms';

type NearbyCategoryKey =
  | 'landmarks'
  | 'shopping'
  | 'education'
  | 'healthcare'
  | 'transit'
  | 'dining';

const CATEGORY_PLACE_TYPES: Record<NearbyCategoryKey, string[]> = {
  landmarks: ['park', 'museum', 'cultural_landmark'],
  shopping: ['shopping_mall', 'department_store'],
  education: ['university', 'school'],
  healthcare: ['hospital', 'medical_lab'],
  transit: ['subway_station', 'transit_station'],
  dining: ['restaurant', 'cafe'],
};

interface NearbyPlaceItem {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  distanceKm: number;
  googleMapsURI?: string;
}

interface RouteSummary {
  distanceMeters: number;
  durationMillis: number;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function checkQuotaError(err: unknown) {
  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

interface MapInnerProps {
  centerLat: number;
  centerLng: number;
  activeCategory: NearbyCategoryKey | null;
  places: NearbyPlaceItem[];
  onPlacesLoaded: (cat: NearbyCategoryKey, items: NearbyPlaceItem[]) => void;
  onLoadingChange: (loading: boolean) => void;
  selectedPlace: NearbyPlaceItem | null;
  onSelectPlace: (place: NearbyPlaceItem | null) => void;
  routeTarget: NearbyPlaceItem | null;
  onRouteSummary: (summary: RouteSummary | null) => void;
  onRouteLoading: (loading: boolean) => void;
}

const LocationMapInner: React.FC<MapInnerProps> = ({
  centerLat,
  centerLng,
  activeCategory,
  places,
  onPlacesLoaded,
  onLoadingChange,
  selectedPlace,
  onSelectPlace,
  routeTarget,
  onRouteSummary,
  onRouteLoading,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');

  // Cache by category using plain Record (never shadows global Map)
  const cacheRef = useRef<Record<string, NearbyPlaceItem[]>>({});
  const inFlightPlacesRef = useRef<string | null>(null);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastRouteKeyRef = useRef<string | null>(null);

  const onPlacesLoadedRef = useRef(onPlacesLoaded);
  const onLoadingChangeRef = useRef(onLoadingChange);
  const onRouteSummaryRef = useRef(onRouteSummary);
  const onRouteLoadingRef = useRef(onRouteLoading);

  useEffect(() => {
    onPlacesLoadedRef.current = onPlacesLoaded;
    onLoadingChangeRef.current = onLoadingChange;
    onRouteSummaryRef.current = onRouteSummary;
    onRouteLoadingRef.current = onRouteLoading;
  });

  // Live Places API (New) Nearby Search when user explicitly chooses a category
  useEffect(() => {
    if (!activeCategory || !placesLib) return;

    const reqKey = `${activeCategory}:${centerLat.toFixed(4)},${centerLng.toFixed(4)}`;
    if (cacheRef.current[reqKey]) {
      onPlacesLoadedRef.current(activeCategory, cacheRef.current[reqKey]);
      return;
    }
    if (inFlightPlacesRef.current === reqKey) return;

    let cancelled = false;
    inFlightPlacesRef.current = reqKey;
    onLoadingChangeRef.current(true);

    const request = {
      fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
      locationRestriction: {
        center: { lat: centerLat, lng: centerLng },
        radius: 2600,
      },
      includedPrimaryTypes: CATEGORY_PLACE_TYPES[activeCategory],
      maxResultCount: 6,
    };

    placesLib.Place.searchNearby(request)
      .then((res) => {
        if (cancelled) return;
        const list: NearbyPlaceItem[] = (res.places ?? [])
          .filter((p) => p.location)
          .map((p, idx) => {
            const loc = p.location!;
            const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
            const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
            return {
              id: p.id || `${activeCategory}_${idx}`,
              name: p.displayName || '—',
              address: p.formattedAddress || '',
              lat,
              lng,
              distanceKm: haversineKm(centerLat, centerLng, lat, lng),
              googleMapsURI: p.googleMapsURI || undefined,
            };
          })
          .sort((a, b) => a.distanceKm - b.distanceKm);

        cacheRef.current[reqKey] = list;
        inFlightPlacesRef.current = null;
        onPlacesLoadedRef.current(activeCategory, list);
        onLoadingChangeRef.current(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        inFlightPlacesRef.current = null;
        checkQuotaError(err);
        onPlacesLoadedRef.current(activeCategory, []);
        onLoadingChangeRef.current(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeCategory, centerLat, centerLng, placesLib]);

  // On-demand Routes API (modern Route.computeRoutes)
  const routeKey = routeTarget
    ? `${centerLat.toFixed(4)},${centerLng.toFixed(4)}->${routeTarget.lat.toFixed(4)},${routeTarget.lng.toFixed(4)}`
    : '';

  useEffect(() => {
    if (!routeKey || !routeTarget || !routesLib || !map) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastRouteKeyRef.current = null;
      onRouteSummaryRef.current(null);
      return;
    }

    if (lastRouteKeyRef.current === routeKey) return;

    let cancelled = false;
    onRouteLoadingRef.current(true);
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const req: google.maps.routes.ComputeRoutesRequest = {
      origin: { lat: centerLat, lng: centerLng },
      destination: { lat: routeTarget.lat, lng: routeTarget.lng },
      travelMode: 'DRIVING',
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    };

    routesLib.Route.computeRoutes(req)
      .then(({ routes }) => {
        if (cancelled) return;
        lastRouteKeyRef.current = routeKey;
        onRouteLoadingRef.current(false);
        const primary = routes?.[0];
        if (!primary) {
          onRouteSummaryRef.current(null);
          return;
        }
        const lines = primary.createPolylines();
        lines.forEach((line: google.maps.Polyline) => {
          line.setOptions({
            strokeColor: '#C9A15B',
            strokeWeight: 5,
            strokeOpacity: 0.92,
          });
          line.setMap(map);
        });
        polylinesRef.current = lines;
        if (primary.viewport) {
          map.fitBounds(primary.viewport, 64);
        }
        onRouteSummaryRef.current({
          distanceMeters: primary.distanceMeters ?? 0,
          durationMillis: primary.durationMillis ?? 0,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastRouteKeyRef.current = routeKey;
        onRouteLoadingRef.current(false);
        checkQuotaError(err);
        onRouteSummaryRef.current(null);
      });

    return () => {
      cancelled = true;
    };
  }, [routeKey, centerLat, centerLng, routeTarget, routesLib, map]);

  // Cleanup polylines on unmount
  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return (
    <>
      {/* Primary Avenue Residence Custom Gold AdvancedMarker */}
      <AdvancedMarker position={{ lat: centerLat, lng: centerLng }} title="AVENUE RESIDENCE">
        <div className="relative flex flex-col items-center -translate-y-2">
          <div className="bg-[#080808] border-2 border-[#C9A15B] px-3 py-1.5 shadow-2xl">
            <span className="font-display-track text-[10px] text-[#C9A15B] tracking-[0.22em] whitespace-nowrap">
              AVENUE RESIDENCE
            </span>
          </div>
          <div className="w-3 h-3 bg-[#C9A15B] rotate-45 -mt-1.5 border-r border-b border-[#080808]" />
        </div>
      </AdvancedMarker>

      {/* Nearby Places Custom Gold Pins */}
      {places.map((p, idx) => {
        const isSelected = selectedPlace?.id === p.id;
        return (
          <AdvancedMarker
            key={p.id}
            position={{ lat: p.lat, lng: p.lng }}
            title={p.name}
            onClick={() => onSelectPlace(p)}
          >
            <div
              className={`w-7 h-7 flex items-center justify-center font-mono text-[11px] font-semibold border transition-transform ${
                isSelected
                  ? 'bg-[#C9A15B] text-[#080808] border-[#F1E9DC] scale-115 shadow-lg'
                  : 'bg-[#121212] text-[#C9A15B] border-[#C9A15B]/80 hover:scale-110'
              }`}
            >
              {idx + 1}
            </div>
          </AdvancedMarker>
        );
      })}

      {/* Anchored InfoWindow for Selected Place */}
      {selectedPlace && (
        <InfoWindow
          position={{ lat: selectedPlace.lat, lng: selectedPlace.lng }}
          onCloseClick={() => onSelectPlace(null)}
        >
          <div className="text-[#111111] p-1 max-w-[220px] space-y-1">
            <p className="font-semibold text-sm">{selectedPlace.name}</p>
            {selectedPlace.address && (
              <p className="text-xs text-neutral-600">{selectedPlace.address}</p>
            )}
            <p className="text-xs font-medium text-amber-800">
              ~{selectedPlace.distanceKm.toFixed(2)} km
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const LocationPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { siteContent } = useCms();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const [activeCategory, setActiveCategory] = useState<NearbyCategoryKey | null>(null);
  const [places, setPlaces] = useState<NearbyPlaceItem[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<NearbyPlaceItem | null>(null);
  const [routeTarget, setRouteTarget] = useState<NearbyPlaceItem | null>(null);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);

  const categories: Array<{
    key: NearbyCategoryKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'landmarks', label: t.location.categories.landmarks, icon: Compass },
    { key: 'shopping', label: t.location.categories.shopping, icon: ShoppingBag },
    { key: 'education', label: t.location.categories.education, icon: GraduationCap },
    { key: 'healthcare', label: t.location.categories.healthcare, icon: HeartPulse },
    { key: 'transit', label: t.location.categories.transit, icon: TrainFront },
    { key: 'dining', label: t.location.categories.dining, icon: Utensils },
  ];

  const handleCategoryClick = (key: NearbyCategoryKey) => {
    setActiveCategory(key);
    setSelectedPlace(null);
    setRouteTarget(null);
    setRouteSummary(null);
  };

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.location.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">{t.location.heading}</h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.location.subtitle}</p>
        </div>

        {/* Transparent Reference Coordinate Disclosure */}
        <div className="mt-8 bg-[#121212] border border-[#C9A15B]/25 px-5 py-3.5 flex items-start gap-3 text-xs text-[#F1E9DC]/80">
          <Info className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
          <div>
            <p>{t.location.demoCoordNotice}</p>
            <p className="mt-1 text-[#9E988E]">
              {pickLang(siteContent, 'officeAddress', lang)} ·{' '}
              <span className="font-mono tabular-nums">
                {siteContent.mapLat.toFixed(4)}, {siteContent.mapLng.toFixed(4)}
              </span>
            </p>
          </div>
        </div>

        {/* Interactive Map + Distance Explorer */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Google Map Canvas */}
          <div className="lg:col-span-8 border border-[#C9A15B]/30 bg-[#111111] overflow-hidden">
            {apiKey ? (
              <div className="h-[460px] lg:h-[580px] w-full">
                <APIProvider apiKey={apiKey} language={lang} region="AZ">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={{ lat: siteContent.mapLat, lng: siteContent.mapLng }}
                    defaultZoom={14}
                    gestureHandling="greedy"
                    colorScheme="DARK"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <LocationMapInner
                      centerLat={siteContent.mapLat}
                      centerLng={siteContent.mapLng}
                      activeCategory={activeCategory}
                      places={places}
                      onPlacesLoaded={(_, items) => setPlaces(items)}
                      onLoadingChange={setLoadingPlaces}
                      selectedPlace={selectedPlace}
                      onSelectPlace={(p) => {
                        setSelectedPlace(p);
                        if (!p) {
                          setRouteTarget(null);
                          setRouteSummary(null);
                        }
                      }}
                      routeTarget={routeTarget}
                      onRouteSummary={setRouteSummary}
                      onRouteLoading={setRouteLoading}
                    />
                  </GoogleMap>
                </APIProvider>
              </div>
            ) : (
              <div className="h-[460px] lg:h-[580px] w-full flex flex-col items-center justify-center p-8 text-center text-[#9E988E]">
                <Building2 className="w-8 h-8 text-[#C9A15B] mb-3" />
                <p>{t.location.mapsUnavailable}</p>
              </div>
            )}
          </div>

          {/* Right Distance & Category Explorer Panel */}
          <div className="lg:col-span-4 bg-[#111111] border border-white/10 p-6 space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-[#F1E9DC]">
                {t.location.exploreNearbyTitle}
              </h2>
              <p className="mt-1.5 text-xs text-[#9E988E] leading-relaxed">
                {t.location.exploreNearbyHint}
              </p>
            </div>

            {/* Category Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => handleCategoryClick(cat.key)}
                    className={`p-3 text-left border transition-colors flex items-center gap-2.5 cursor-pointer ${
                      active
                        ? 'bg-[#C9A15B] border-[#C9A15B] text-[#080808] font-semibold'
                        : 'bg-[#0A0A0A] border-white/10 text-[#F1E9DC]/85 hover:border-[#C9A15B]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs leading-tight">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Nearby Results */}
            <div className="border-t border-white/10 pt-5 space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {!activeCategory && (
                <p className="text-xs text-[#9E988E] leading-relaxed">
                  {t.location.selectCategoryPrompt}
                </p>
              )}

              {loadingPlaces && (
                <div className="flex items-center gap-2 text-xs text-[#C9A15B]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.location.loadingPlaces}</span>
                </div>
              )}

              {activeCategory && !loadingPlaces && places.length === 0 && (
                <p className="text-xs text-[#9E988E]">{t.location.noPlacesFound}</p>
              )}

              {!loadingPlaces &&
                places.map((p, idx) => {
                  const selected = selectedPlace?.id === p.id;
                  const isRouted = routeTarget?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPlace(p)}
                      className={`p-3.5 border transition-colors cursor-pointer space-y-2 ${
                        selected
                          ? 'bg-[#171717] border-[#C9A15B]'
                          : 'bg-[#0C0C0C] border-white/10 hover:border-[#C9A15B]/45'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-xs text-[#C9A15B]">{idx + 1}.</span>
                          <span className="text-sm font-medium text-[#F1E9DC] truncate">
                            {p.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#C9A15B] tabular-nums shrink-0">
                          ~{p.distanceKm.toFixed(1)} km
                        </span>
                      </div>

                      {p.address && (
                        <p className="text-[11px] text-[#9E988E] leading-snug">{p.address}</p>
                      )}

                      <div className="pt-1 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPlace(p);
                            setRouteTarget(p);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#C9A15B] hover:text-[#E6C78B] cursor-pointer"
                        >
                          <Navigation className="w-3 h-3" />
                          {routeLoading && isRouted
                            ? t.location.computingRoute
                            : t.location.computeRoute}
                        </button>

                        {p.googleMapsURI && (
                          <a
                            href={p.googleMapsURI}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] text-[#9E988E] hover:text-[#F1E9DC]"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {t.location.openInGoogleMaps}
                          </a>
                        )}
                      </div>

                      {isRouted && routeSummary && (
                        <div className="mt-2 pt-2 border-t border-[#C9A15B]/25 flex items-center justify-between text-xs tabular-nums">
                          <span className="text-[#9E988E]">
                            {t.location.routeDistance}:{' '}
                            <strong className="text-[#F1E9DC]">
                              {(routeSummary.distanceMeters / 1000).toFixed(2)} km
                            </strong>
                          </span>
                          <span className="text-[#9E988E]">
                            {t.location.driveTime}:{' '}
                            <strong className="text-[#C9A15B]">
                              {Math.max(1, Math.round(routeSummary.durationMillis / 60000))} min
                            </strong>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>

            <p className="text-[11px] text-[#9E988E] pt-3 border-t border-white/10 leading-relaxed">
              {t.location.routeDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
