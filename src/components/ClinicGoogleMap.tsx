/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Building2,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import type { Language } from '../lib/i18n';

export type ClinicLocationId = 'cmrb' | 'unimed';

interface ClinicLocationSpec {
  id: ClinicLocationId;
  textQuery: string;
  fallbackMapsQuery: string;
  pinBackground: string;
  pinBorder: string;
  pinGlyph: string;
}

const CLINIC_LOCATIONS: Record<ClinicLocationId, ClinicLocationSpec> = {
  cmrb: {
    id: 'cmrb',
    textQuery:
      'Centro Médico Rio Branco, Av. Barão do Rio Branco, 1034 - Centro, Juiz de Fora - MG',
    fallbackMapsQuery:
      'Centro Médico Rio Branco Av Barão do Rio Branco 1034 Juiz de Fora MG',
    pinBackground: '#087E8B',
    pinBorder: '#0B3954',
    pinGlyph: '#FFFFFF',
  },
  unimed: {
    id: 'unimed',
    textQuery: 'Hospital Unimed Juiz de Fora, MG',
    fallbackMapsQuery: 'Hospital Unimed Juiz de Fora MG',
    pinBackground: '#0B3954',
    pinBorder: '#087E8B',
    pinGlyph: '#D4B46A',
  },
};

interface ResolvedPlace {
  locationId: ClinicLocationId;
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI: string;
}

// Ephemeral in-memory session lookup only (cleared when the browser tab closes)
const sessionPlaceCache: Record<string, ResolvedPlace> = {};
const inFlightSearches: Record<string, Promise<ResolvedPlace | null>> = {};

function isQuotaError(err: unknown): boolean {
  if (!err) return false;
  const anyErr = err as { code?: unknown; status?: unknown; message?: unknown };
  const joined = `${String(anyErr.code ?? '')} ${String(anyErr.status ?? '')} ${String(
    anyErr.message ?? err
  )}`.toUpperCase();
  return (
    joined.includes('RESOURCE_EXHAUSTED') ||
    joined.includes('OVER_QUERY_LIMIT') ||
    joined.includes('QUOTA') ||
    joined.includes('429')
  );
}

function getFallbackMapsUrl(query: string, placeId?: string): string {
  const params = new URLSearchParams({ api: '1', query });
  if (placeId) {
    params.set('query_place_id', placeId);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

interface LocalizedLocationCopy {
  name: string;
  role: string;
  referenceAddress: string;
}

interface MapCopy {
  kicker: string;
  contactTitle: string;
  locationsTitle: string;
  subtitle: string;
  loadingLabel: string;
  loadErrorTitle: string;
  loadErrorDesc: string;
  noKeyNotice: string;
  retryBtn: string;
  directionsBtn: string;
  infoWindowDirections: string;
  consentTitle: string;
  consentDesc: string;
  consentBtn: string;
  locations: Record<ClinicLocationId, LocalizedLocationCopy>;
}

const MAP_COPY: Record<Language, MapCopy> = {
  pt: {
    kicker: 'Localização no Mapa',
    contactTitle: 'Como chegar ao consultório',
    locationsTitle: 'Mapa interativo dos locais de atendimento',
    subtitle:
      'Consulte a localização no Centro de Juiz de Fora e trace sua rota diretamente pelo Google Maps.',
    loadingLabel: 'Carregando mapa e localização...',
    loadErrorTitle: 'Mapa interativo indisponível no momento',
    loadErrorDesc:
      'Você ainda pode abrir o endereço diretamente no Google Maps para traçar sua rota.',
    noKeyNotice:
      'Ative a visualização direta no Google Maps utilizando o botão de rotas abaixo.',
    retryBtn: 'Tentar novamente',
    directionsBtn: 'Abrir rotas no Google Maps',
    infoWindowDirections: 'Traçar rota no Google Maps',
    consentTitle: 'Mapa interativo do Google Maps',
    consentDesc:
      'O mapa interativo está oculto pelas suas preferências de privacidade para mídias externas.',
    consentBtn: 'Carregar mapa interativo',
    locations: {
      cmrb: {
        name: 'Centro Médico Rio Branco (CMRB)',
        role: 'Consultório Principal e Consultas',
        referenceAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG',
      },
      unimed: {
        name: 'Hospital Unimed Juiz de Fora',
        role: 'Plantões e Procedimentos Cirúrgicos',
        referenceAddress: 'Juiz de Fora - MG • Corpo Clínico e Plantão Ortopédico',
      },
    },
  },
  en: {
    kicker: 'Map Location',
    contactTitle: 'How to reach the clinic',
    locationsTitle: 'Interactive practice locations map',
    subtitle:
      'View the clinic location in downtown Juiz de Fora and get directions directly on Google Maps.',
    loadingLabel: 'Loading map and location...',
    loadErrorTitle: 'Interactive map currently unavailable',
    loadErrorDesc:
      'You can still open the address directly in Google Maps to get directions.',
    noKeyNotice: 'Use the directions button below to open the clinic location in Google Maps.',
    retryBtn: 'Try again',
    directionsBtn: 'Open directions in Google Maps',
    infoWindowDirections: 'Get directions on Google Maps',
    consentTitle: 'Interactive Google Map',
    consentDesc:
      'The interactive map is paused according to your external media privacy preferences.',
    consentBtn: 'Load interactive map',
    locations: {
      cmrb: {
        name: 'Centro Médico Rio Branco (CMRB)',
        role: 'Main Private Practice & Consultations',
        referenceAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG',
      },
      unimed: {
        name: 'Hospital Unimed Juiz de Fora',
        role: 'Hospital Care & Orthopedic On-Call',
        referenceAddress: 'Juiz de Fora - MG • Orthopedic Clinical Staff',
      },
    },
  },
  es: {
    kicker: 'Ubicación en el Mapa',
    contactTitle: 'Cómo llegar al consultorio',
    locationsTitle: 'Mapa interactivo de los centros de atención',
    subtitle:
      'Consulte la ubicación en el centro de Juiz de Fora y trace su ruta directamente en Google Maps.',
    loadingLabel: 'Cargando mapa y ubicación...',
    loadErrorTitle: 'Mapa interactivo no disponible en este momento',
    loadErrorDesc:
      'Aún puede abrir la dirección directamente en Google Maps para obtener indicaciones.',
    noKeyNotice:
      'Utilice el botón de rutas a continuación para abrir la ubicación en Google Maps.',
    retryBtn: 'Intentar de nuevo',
    directionsBtn: 'Abrir rutas en Google Maps',
    infoWindowDirections: 'Trazar ruta en Google Maps',
    consentTitle: 'Mapa interactivo de Google Maps',
    consentDesc:
      'El mapa interactivo está oculto según sus preferencias de privacidad para medios externos.',
    consentBtn: 'Cargar mapa interactivo',
    locations: {
      cmrb: {
        name: 'Centro Médico Rio Branco (CMRB)',
        role: 'Consultorio Principal y Citas',
        referenceAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG',
      },
      unimed: {
        name: 'Hospital Unimed Juiz de Fora',
        role: 'Guardias y Procedimientos Quirúrgicos',
        referenceAddress: 'Juiz de Fora - MG • Cuerpo Clínico de Ortopedia',
      },
    },
  },
  fr: {
    kicker: 'Localisation sur la Carte',
    contactTitle: 'Comment accéder au cabinet',
    locationsTitle: 'Carte interactive des lieux de consultation',
    subtitle:
      'Consultez la localisation au centre de Juiz de Fora et calculez votre itinéraire sur Google Maps.',
    loadingLabel: 'Chargement de la carte et de la localisation...',
    loadErrorTitle: 'Carte interactive indisponible pour le moment',
    loadErrorDesc:
      'Vous pouvez toujours ouvrir l’adresse directement dans Google Maps pour obtenir l’itinéraire.',
    noKeyNotice:
      'Utilisez le bouton d’itinéraire ci-dessous pour ouvrir l’emplacement dans Google Maps.',
    retryBtn: 'Réessayer',
    directionsBtn: 'Ouvrir l’itinéraire dans Google Maps',
    infoWindowDirections: 'Itinéraire sur Google Maps',
    consentTitle: 'Carte interactive Google Maps',
    consentDesc:
      'La carte interactive est masquée selon vos préférences de confidentialité pour les médias externes.',
    consentBtn: 'Charger la carte interactive',
    locations: {
      cmrb: {
        name: 'Centro Médico Rio Branco (CMRB)',
        role: 'Cabinet Principal et Consultations',
        referenceAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG',
      },
      unimed: {
        name: 'Hospital Unimed Juiz de Fora',
        role: 'Gardes et Interventions Chirurgicales',
        referenceAddress: 'Juiz de Fora - MG • Équipe Orthopédique',
      },
    },
  },
};

function toMapsLanguage(lang: Language): string {
  if (lang === 'pt') return 'pt-BR';
  return lang;
}

function MapCameraController({
  targetLocation,
}: {
  targetLocation: google.maps.LatLngLiteral;
}) {
  const map = useMap();
  const prevCoordRef = useRef<string>('');

  useEffect(() => {
    if (!map) return;
    const coordKey = `${targetLocation.lat},${targetLocation.lng}`;
    if (prevCoordRef.current && prevCoordRef.current !== coordKey) {
      map.panTo(targetLocation);
      map.setZoom(16);
    }
    prevCoordRef.current = coordKey;
  }, [map, targetLocation]);

  return null;
}

function ClinicMarkerWithInfo({
  place,
  spec,
  roleLabel,
  directionsLabel,
  isOpen,
  onSelect,
  onClose,
}: {
  place: ResolvedPlace;
  spec: ClinicLocationSpec;
  roleLabel: string;
  directionsLabel: string;
  isOpen: boolean;
  onSelect: () => void;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={onSelect}
      >
        <Pin
          background={spec.pinBackground}
          borderColor={spec.pinBorder}
          glyphColor={spec.pinGlyph}
          scale={isOpen ? 1.15 : 1}
        />
      </AdvancedMarker>

      {isOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={290} onCloseClick={onClose}>
          <div className="p-1 space-y-1.5 text-[#0B3954] max-w-[260px]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#087E8B]">
              {roleLabel}
            </p>
            <h3 className="text-sm font-bold leading-snug text-[#0B3954]">
              {place.displayName}
            </h3>
            {place.formattedAddress && (
              <p className="text-xs text-[#1F2937]/80 leading-relaxed">
                {place.formattedAddress}
              </p>
            )}
            <a
              href={place.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#087E8B] hover:text-[#06636E] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{directionsLabel}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveMapContent({
  activeId,
  mapLanguage,
  lang,
  copy,
  openInfoId,
  onSelectMarker,
  onCloseInfo,
  onPlaceResolved,
}: {
  activeId: ClinicLocationId;
  mapLanguage: string;
  lang: Language;
  copy: MapCopy;
  openInfoId: ClinicLocationId | null;
  onSelectMarker: (id: ClinicLocationId) => void;
  onCloseInfo: () => void;
  onPlaceResolved: (place: ResolvedPlace) => void;
}) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedPlace>>(() => ({
    ...sessionPlaceCache,
  }));
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  const requestKey = `${activeId}|${mapLanguage}|${retryTick}`;
  const cacheKey = `${activeId}|${mapLanguage}`;

  useEffect(() => {
    const cached = sessionPlaceCache[cacheKey];
    if (cached) {
      setResolvedMap((prev) => ({ ...prev, [activeId]: cached }));
      setLookupError(null);
      setIsLoading(false);
      onPlaceResolvedRef.current(cached);
      return;
    }

    if (!placesLib) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    setIsLoading(true);
    setLookupError(null);

    const spec = CLINIC_LOCATIONS[activeId];

    let searchPromise = inFlightSearches[requestKey];
    if (!searchPromise) {
      searchPromise = placesLib.Place.searchByText({
        textQuery: spec.textQuery,
        fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
        language: mapLanguage,
        region: 'br',
        maxResultCount: 1,
      })
        .then((response) => {
          const first = response?.places?.[0];
          if (!first || !first.location) {
            return null;
          }
          const lat = first.location.lat();
          const lng = first.location.lng();
          const displayName = first.displayName || copy.locations[activeId].name;
          const formattedAddress =
            first.formattedAddress || copy.locations[activeId].referenceAddress;
          const resolved: ResolvedPlace = {
            locationId: activeId,
            placeId: first.id || '',
            displayName,
            formattedAddress,
            location: { lat, lng },
            googleMapsURI:
              first.googleMapsURI || getFallbackMapsUrl(spec.fallbackMapsQuery, first.id),
          };
          sessionPlaceCache[cacheKey] = resolved;
          return resolved;
        })
        .finally(() => {
          delete inFlightSearches[requestKey];
        });

      inFlightSearches[requestKey] = searchPromise;
    }

    searchPromise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        setIsLoading(false);
        if (resolved) {
          setResolvedMap((prev) => ({ ...prev, [activeId]: resolved }));
          onPlaceResolvedRef.current(resolved);
        } else {
          setLookupError(copy.loadErrorDesc);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        setIsLoading(false);
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(copy.loadErrorDesc);
      });

    return () => {
      cancelled = true;
    };
    // Only primitive dependencies and placesLib to avoid infinite request loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placesLib, requestKey, activeId, mapLanguage]);

  const handleRetry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    setLookupError(null);
    setRetryTick((t) => t + 1);
  }, []);

  const activePlace = resolvedMap[activeId] ?? sessionPlaceCache[cacheKey];
  const fallbackDirectionsUrl = getFallbackMapsUrl(
    CLINIC_LOCATIONS[activeId].fallbackMapsQuery
  );

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[360px] md:h-[420px] w-full rounded-xl border border-[#0B3954]/12 dark:border-white/15 bg-[#F4F9FC] dark:bg-[#0B1E2D] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <AlertCircle className="w-8 h-8 text-[#B89242]" strokeWidth={1.65} aria-hidden="true" />
        <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
          {copy.loadErrorTitle}
        </p>
        <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] max-w-md">
          {copy.loadErrorDesc}
        </p>
        <a
          href={fallbackDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.directionsBtn}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (!activePlace && lookupError && !isLoading) {
    return (
      <div className="h-[360px] md:h-[420px] w-full rounded-xl border border-[#0B3954]/12 dark:border-white/15 bg-[#F4F9FC] dark:bg-[#0B1E2D] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <AlertCircle className="w-8 h-8 text-[#B89242]" strokeWidth={1.65} aria-hidden="true" />
        <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
          {copy.loadErrorTitle}
        </p>
        <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] max-w-md">
          {lookupError}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-xs font-semibold text-[#0B3954] dark:text-white hover:border-[#087E8B] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.retryBtn}</span>
          </button>
          <a
            href={fallbackDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.directionsBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (!activePlace) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="h-[360px] md:h-[420px] w-full rounded-xl border border-[#0B3954]/10 dark:border-white/10 bg-[#E8F2F8]/65 dark:bg-[#0B1E2D] flex flex-col items-center justify-center gap-3 text-[#0B3954] dark:text-[#CBD9E4]"
      >
        <Loader2 className="w-7 h-7 animate-spin text-[#087E8B]" aria-hidden="true" />
        <span className="text-xs font-medium">{copy.loadingLabel}</span>
      </div>
    );
  }

  const visiblePlaces = (['cmrb', 'unimed'] as ClinicLocationId[])
    .map((id) => resolvedMap[id] ?? sessionPlaceCache[`${id}|${mapLanguage}`])
    .filter((p): p is ResolvedPlace => Boolean(p));

  return (
    <div className="relative w-full h-[360px] md:h-[420px] rounded-xl overflow-hidden border border-[#0B3954]/12 dark:border-white/15 bg-[#E8F2F8] dark:bg-[#0B1E2D] shadow-sm">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={activePlace.location}
        defaultZoom={16}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <MapCameraController targetLocation={activePlace.location} />
        {visiblePlaces.map((place) => (
          <ClinicMarkerWithInfo
            key={`${place.locationId}-${lang}`}
            place={place}
            spec={CLINIC_LOCATIONS[place.locationId]}
            roleLabel={copy.locations[place.locationId].role}
            directionsLabel={copy.infoWindowDirections}
            isOpen={openInfoId === place.locationId}
            onSelect={() => onSelectMarker(place.locationId)}
            onClose={onCloseInfo}
          />
        ))}
      </GoogleMap>

      {isLoading && (
        <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#0B1E2D]/95 text-[#0B3954] dark:text-white text-xs font-medium shadow-md border border-[#0B3954]/10">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#087E8B]" aria-hidden="true" />
          <span>{copy.loadingLabel}</span>
        </div>
      )}
    </div>
  );
}

interface ClinicGoogleMapProps {
  lang: Language;
  variant?: 'contact' | 'locations';
  defaultLocation?: ClinicLocationId;
  externalMediaAllowed?: boolean;
}

export function ClinicGoogleMap({
  lang,
  variant = 'contact',
  defaultLocation = 'cmrb',
  externalMediaAllowed = true,
}: ClinicGoogleMapProps) {
  const copy = MAP_COPY[lang] ?? MAP_COPY.pt;
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
  const mapLanguage = toMapsLanguage(lang);

  const [activeId, setActiveId] = useState<ClinicLocationId>(defaultLocation);
  const [openInfoId, setOpenInfoId] = useState<ClinicLocationId | null>(defaultLocation);
  const [manualConsentLoaded, setManualConsentLoaded] = useState(false);
  const [activeResolved, setActiveResolved] = useState<ResolvedPlace | null>(null);

  const canLoadMap = externalMediaAllowed || manualConsentLoaded;
  const activeCopy = copy.locations[activeId];

  const handleSelectLocation = useCallback((id: ClinicLocationId) => {
    setActiveId(id);
    setOpenInfoId(id);
    const cached = sessionPlaceCache[`${id}|${toMapsLanguage(lang)}`];
    setActiveResolved(cached ?? null);
  }, [lang]);

  const handlePlaceResolved = useCallback((place: ResolvedPlace) => {
    setActiveResolved(place);
  }, []);

  const directionsHref =
    activeResolved?.locationId === activeId && activeResolved.googleMapsURI
      ? activeResolved.googleMapsURI
      : getFallbackMapsUrl(CLINIC_LOCATIONS[activeId].fallbackMapsQuery);

  const displayAddress =
    activeResolved?.locationId === activeId && activeResolved.formattedAddress
      ? activeResolved.formattedAddress
      : activeCopy.referenceAddress;

  return (
    <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
      {/* Header + Location Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#D4B46A]">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3954] dark:text-white leading-tight">
            {variant === 'locations' ? copy.locationsTitle : copy.contactTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Location Toggle Tabs */}
        <div
          role="tablist"
          aria-label={copy.kicker}
          className="inline-flex flex-wrap gap-2 bg-[#F4F9FC] dark:bg-[#081520] p-1.5 rounded-xl border border-[#0B3954]/10 dark:border-white/10 self-start lg:self-auto"
        >
          {(['cmrb', 'unimed'] as ClinicLocationId[]).map((id) => {
            const selected = activeId === id;
            const Icon = id === 'cmrb' ? Building2 : ShieldCheck;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectLocation(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#087E8B] text-white shadow-sm'
                    : 'text-[#0B3954] dark:text-[#BFD7EA] hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{copy.locations[id].name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Viewport */}
      {!canLoadMap ? (
        <div className="h-[320px] w-full rounded-xl border border-[#0B3954]/12 dark:border-white/15 bg-[#F4F9FC] dark:bg-[#0B1E2D] flex flex-col items-center justify-center p-6 text-center space-y-3">
          <MapPin className="w-8 h-8 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
          <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
            {copy.consentTitle}
          </p>
          <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] max-w-md">
            {copy.consentDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setManualConsentLoaded(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.consentBtn}</span>
            </button>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-white text-xs font-semibold hover:border-[#087E8B] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.directionsBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : !apiKey ? (
        <div className="h-[320px] w-full rounded-xl border border-[#0B3954]/12 dark:border-white/15 bg-[#F4F9FC] dark:bg-[#0B1E2D] flex flex-col items-center justify-center p-6 text-center space-y-3">
          <MapPin className="w-8 h-8 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
          <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
            {activeCopy.name}
          </p>
          <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] max-w-md">
            {copy.noKeyNotice}
          </p>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.directionsBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <APIProvider
          apiKey={apiKey}
          language={mapLanguage}
          region="BR"
          libraries={['places', 'marker']}
        >
          <InteractiveMapContent
            activeId={activeId}
            mapLanguage={mapLanguage}
            lang={lang}
            copy={copy}
            openInfoId={openInfoId}
            onSelectMarker={(id) => {
              setActiveId(id);
              setOpenInfoId((prev) => (prev === id ? null : id));
            }}
            onCloseInfo={() => setOpenInfoId(null)}
            onPlaceResolved={handlePlaceResolved}
          />
        </APIProvider>
      )}

      {/* Selected Location Summary Bar & Directions CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 border-t border-[#0B3954]/10 dark:border-white/10">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#0B3954] dark:text-white">
            {activeResolved?.locationId === activeId
              ? activeResolved.displayName
              : activeCopy.name}
          </p>
          <p className="text-xs text-[#1F2937]/75 dark:text-[#CBD9E4] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#B89242] shrink-0" aria-hidden="true" />
            <span>{displayAddress}</span>
          </p>
        </div>

        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.directionsBtn}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
