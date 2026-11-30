/// <reference types="google.maps" />
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  AdvancedMarkerProps,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowRight, MapPin, RotateCcw } from 'lucide-react';
import { EXPERT_DESTINATIONS } from '../data/siteContent';
import { ExpertDestination, ResolvedPlaceLocation } from '../types';

const SESSION_CACHE_KEY = 'domo_expert_places_v1';
const JAPAN_DEFAULT_CENTER = { lat: 36.2048, lng: 138.2529 };
const JAPAN_DEFAULT_ZOOM = 5.4;

type AdvancedMarkerInstance = google.maps.marker.AdvancedMarkerElement;

interface AdvancedMarkerWithRefProps extends AdvancedMarkerProps {
  onMarkerClick: (marker: AdvancedMarkerInstance) => void;
  onMarkerMount?: (marker: AdvancedMarkerInstance | null) => void;
}

function AdvancedMarkerWithRef({
  children,
  onMarkerClick,
  onMarkerMount,
  ...advancedMarkerProps
}: AdvancedMarkerWithRefProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    onMarkerMount?.(marker);
  }, [marker, onMarkerMount]);

  return (
    <AdvancedMarker
      ref={markerRef}
      onClick={() => {
        if (marker) {
          onMarkerClick(marker);
        }
      }}
      {...advancedMarkerProps}
    >
      {children}
    </AdvancedMarker>
  );
}

interface JapanExpertiseMapProps {
  onExploreJourney?: (journeyId: string) => void;
  onInquireDestination?: (destinationName: string) => void;
}

export function JapanExpertiseMap({
  onExploreJourney,
  onInquireDestination,
}: JapanExpertiseMapProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');

  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedPlaceLocation>>(() => {
    try {
      const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached) as Record<string, ResolvedPlaceLocation>;
      }
    } catch {
      // Ignore storage failures
    }
    return {};
  });
  const [isResolving, setIsResolving] = useState(false);
  const [resolveError, setResolveError] = useState<string | null>(null);
  const [selectedDestId, setSelectedDestId] = useState<string>('tokyo');
  const [hoverDestId, setHoverDestId] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<AdvancedMarkerInstance | null>(null);
  const [infoWindowShown, setInfoWindowShown] = useState(false);

  const markerInstancesRef = useRef<Record<string, AdvancedMarkerInstance | null>>({});

  // Resolve coordinates & official Google Maps place metadata via Places API (New)
  useEffect(() => {
    if (!placesLib) return;

    const missing = EXPERT_DESTINATIONS.filter((dest) => !resolvedMap[dest.id]);
    if (missing.length === 0) return;

    let cancelled = false;
    setIsResolving(true);
    setResolveError(null);

    const resolveAll = async () => {
      const nextEntries: Record<string, ResolvedPlaceLocation> = { ...resolvedMap };

      for (const dest of missing) {
        if (cancelled) return;
        try {
          const { places } = await placesLib.Place.searchByText({
            textQuery: dest.placesQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location'],
            language: 'en',
            region: 'jp',
            maxResultCount: 1,
          });

          const top = places?.[0];
          if (top?.location) {
            nextEntries[dest.id] = {
              id: dest.id,
              placeId: top.id || dest.id,
              displayName: top.displayName || dest.name,
              formattedAddress: top.formattedAddress || `${dest.prefecture}, Japan`,
              lat: top.location.lat(),
              lng: top.location.lng(),
            };
          }
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          if (
            message.includes('RESOURCE_EXHAUSTED') ||
            message.includes('429') ||
            message.includes('OVER_QUERY_LIMIT') ||
            message.includes('quota')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            if (!cancelled) {
              setResolveError('Map place search quota reached. Please try again later.');
            }
            break;
          }
          if (!cancelled) {
            setResolveError('Unable to load all destination coordinates from Google Maps.');
          }
        }
      }

      if (!cancelled) {
        setResolvedMap(nextEntries);
        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(nextEntries));
        } catch {
          // Ignore storage quota errors
        }
        setIsResolving(false);
      }
    };

    void resolveAll();

    return () => {
      cancelled = true;
    };
  }, [placesLib, resolvedMap]);

  const fitAllDestinations = useCallback(() => {
    if (!map || !coreLib) return;
    const locations = Object.values(resolvedMap);
    if (locations.length === 0) {
      map.panTo(JAPAN_DEFAULT_CENTER);
      map.setZoom(JAPAN_DEFAULT_ZOOM);
      return;
    }

    const bounds = new coreLib.LatLngBounds();
    locations.forEach((loc) => bounds.extend({ lat: loc.lat, lng: loc.lng }));
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
    setInfoWindowShown(false);
    setSelectedMarker(null);
  }, [map, coreLib, resolvedMap]);

  // Fit bounds once all 6 destinations resolve for the first time
  const resolvedCount = Object.keys(resolvedMap).length;
  useEffect(() => {
    if (map && coreLib && resolvedCount >= 4) {
      const bounds = new coreLib.LatLngBounds();
      Object.values(resolvedMap).forEach((loc) =>
        bounds.extend({ lat: loc.lat, lng: loc.lng })
      );
      map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
    }
  }, [map, coreLib, resolvedCount]);

  const handleSelectDestination = useCallback(
    (dest: ExpertDestination, markerInstance?: AdvancedMarkerInstance) => {
      setSelectedDestId(dest.id);
      const resolved = resolvedMap[dest.id];
      const targetMarker = markerInstance || markerInstancesRef.current[dest.id] || null;

      if (map && resolved) {
        map.panTo({ lat: resolved.lat, lng: resolved.lng });
        const currentZoom = map.getZoom() ?? JAPAN_DEFAULT_ZOOM;
        if (currentZoom < 7) {
          map.setZoom(8);
        }
      }

      if (targetMarker) {
        setSelectedMarker(targetMarker);
        setInfoWindowShown(true);
      }
    },
    [map, resolvedMap]
  );

  const selectedDestination = useMemo(
    () =>
      EXPERT_DESTINATIONS.find((d) => d.id === selectedDestId) || EXPERT_DESTINATIONS[0],
    [selectedDestId]
  );

  const selectedResolved = resolvedMap[selectedDestination.id];

  // Sort northernmost first so southern pins layer cleanly in front
  const sortedMarkers = useMemo(() => {
    return EXPERT_DESTINATIONS.map((dest) => ({
      dest,
      loc: resolvedMap[dest.id],
    }))
      .filter(
        (item): item is { dest: ExpertDestination; loc: ResolvedPlaceLocation } =>
          Boolean(item.loc)
      )
      .sort((a, b) => b.loc.lat - a.loc.lat)
      .map((item, idx) => ({ ...item, baseZIndex: idx + 1 }));
  }, [resolvedMap]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#DED8CC] bg-white rounded-xl overflow-hidden shadow-xs">
      {/* Left: Interactive 6-Destination Expertise Selector */}
      <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DED8CC] bg-[#FDFCF9]">
        <div className="p-6 sm:p-7 border-b border-[#EAE4D9] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#5E5A52]">
              Regional Specialists · 6 Core Destinations
            </p>
            <h3 className="font-serif text-2xl font-medium text-[#1A1917] mt-1">
              Where We Know Every Trail
            </h3>
          </div>
          <button
            type="button"
            onClick={fitAllDestinations}
            title="Reset map to view all six regions"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E4DED3] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>View All</span>
          </button>
        </div>

        <div className="divide-y divide-[#EAE4D9] flex-1">
          {EXPERT_DESTINATIONS.map((dest) => {
            const isSelected = dest.id === selectedDestId;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => handleSelectDestination(dest)}
                onMouseEnter={() => setHoverDestId(dest.id)}
                onMouseLeave={() => setHoverDestId(null)}
                className={`w-full text-left px-6 sm:px-7 py-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D3557] ${
                  isSelected ? 'bg-[#F2EFE9]' : 'hover:bg-[#F7F4EE]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span
                      className={`font-serif text-xl font-medium ${
                        isSelected ? 'text-[#1D3557]' : 'text-[#1A1917]'
                      }`}
                    >
                      {dest.name}
                    </span>
                    <span className="text-xs text-[#78736A]">{dest.japaneseName}</span>
                  </div>
                  <span className="text-xs text-[#5E5A52] shrink-0">
                    {dest.regionLabel}
                  </span>
                </div>
                <p className="text-xs text-[#5E5A52] mt-1 leading-relaxed line-clamp-1">
                  {dest.specialty}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Destination Brief */}
        <div className="p-6 sm:p-7 bg-[#F5F2EB] border-t border-[#DED8CC] space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5E5A52]">
            <span>{selectedDestination.prefecture}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{selectedDestination.bestSeasons}</span>
          </div>
          <p className="text-sm text-[#2E2C28] leading-relaxed">
            {selectedDestination.summary}
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-4">
            {onExploreJourney && (
              <button
                type="button"
                onClick={() => onExploreJourney(selectedDestination.recommendedJourneyId)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors cursor-pointer"
              >
                <span>See Curated Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onInquireDestination && (
              <button
                type="button"
                onClick={() => onInquireDestination(selectedDestination.name)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5A52] hover:text-[#1A1917] underline underline-offset-4 transition-colors cursor-pointer"
              >
                <span>Inquire about {selectedDestination.name}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right: Interactive Google Map with Advanced Markers */}
      <div className="lg:col-span-7 relative h-[440px] sm:h-[500px] lg:h-[640px] w-full bg-[#EAE4D9]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={JAPAN_DEFAULT_CENTER}
          defaultZoom={JAPAN_DEFAULT_ZOOM}
          gestureHandling="cooperative"
          clickableIcons={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          onClick={() => {
            setInfoWindowShown(false);
          }}
          className="w-full h-full"
        >
          {sortedMarkers.map(({ dest, loc, baseZIndex }) => {
            const isSelected = selectedDestId === dest.id;
            const isHovered = hoverDestId === dest.id;
            const zIndex = isSelected ? 1000 : isHovered ? 999 : baseZIndex;

            return (
              <AdvancedMarkerWithRef
                key={dest.id}
                position={{ lat: loc.lat, lng: loc.lng }}
                zIndex={zIndex}
                title={`${dest.name} — ${dest.specialty}`}
                onMouseEnter={() => setHoverDestId(dest.id)}
                onMouseLeave={() => setHoverDestId(null)}
                onMarkerClick={(marker) => {
                  markerInstancesRef.current[dest.id] = marker;
                  handleSelectDestination(dest, marker);
                }}
                onMarkerMount={(el) => {
                  if (el) {
                    markerInstancesRef.current[dest.id] = el;
                  }
                }}
              >
                <Pin
                  background={isSelected || isHovered ? '#A63A2B' : '#1D3557'}
                  borderColor={isSelected || isHovered ? '#7A271B' : '#102038'}
                  glyphColor="#F9F7F3"
                  scale={isSelected ? 1.2 : isHovered ? 1.12 : 1}
                />
              </AdvancedMarkerWithRef>
            );
          })}

          {infoWindowShown && selectedMarker && selectedResolved && (
            <InfoWindow
              anchor={selectedMarker}
              pixelOffset={[0, -4]}
              maxWidth={280}
              onCloseClick={() => setInfoWindowShown(false)}
            >
              <div className="p-1 text-[#1A1917] font-sans">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A63A2B]">
                  {selectedDestination.regionLabel} · {selectedDestination.japaneseName}
                </p>
                <h4 className="font-serif text-lg font-semibold text-[#1A1917] mt-0.5">
                  {selectedResolved.displayName}
                </h4>
                <p className="text-xs text-[#5E5A52] mt-0.5">
                  {selectedResolved.formattedAddress}
                </p>
                <p className="text-xs text-[#2E2C28] mt-2 leading-relaxed">
                  {selectedDestination.specialty}
                </p>
                {onInquireDestination && (
                  <button
                    type="button"
                    onClick={() => onInquireDestination(selectedDestination.name)}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1D3557] hover:underline cursor-pointer"
                  >
                    <MapPin className="w-3 h-3" />
                    <span>Plan a visit to {selectedDestination.name}</span>
                  </button>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {(isResolving || resolveError) && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-xs border border-[#DED8CC] px-3.5 py-2 rounded-md shadow-sm text-xs text-[#2E2C28]">
            {resolveError ? resolveError : 'Locating our six expert regions across Japan...'}
          </div>
        )}
      </div>
    </div>
  );
}
