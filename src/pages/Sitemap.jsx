/**
 * ================================================================================
 * File: Sitemap.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected map text, stop names and popups to translations
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Added Talking Trees as their own map view (tree cards,
 *   stamps game, QR codes), both trail stops and trees on the overview, dark-mode legend and buttons
 * Description: Interactive trail map component with static view, geolocation tracking,
 * proximity-based audio triggers (Talking Trees), and real-time POI detection.
 * Uses Leaflet for map rendering and geospatial utilities for distance calculations.
 * ================================================================================
 */

import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  Polyline,
  Circle,
  Tooltip,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import mapData from "../data/map.json";
import talkingTreesData from "../data/talkingTrees.json";
import TreeCard from "../talkingTrees/TreeCard";
import StampsPanel from "../talkingTrees/StampsPanel";
import useTreeStamps from "../talkingTrees/useTreeStamps";
import { useLanguage } from "../locales/LanguageContext";
import { playAudio, stopAudio } from "../utils/audioController";
import {
  pointInPolygon,
  distanceToPolygonMeters,
  getClosestPoiWithinRadius,
} from "../utils/geo";

// Import marker images
import hikingIcon from "../assets/hiking.png";
import farmIcon from "../assets/farm.png";
import wellIcon from "../assets/water-well.png";
import sittingIcon from "../assets/sitting.png";
import birchIcon from "../assets/birch.png";
import forestIcon from "../assets/homepage-banner.jpg";

// ============================================================================
// Icon Configuration
// ============================================================================

/**
 * Custom icon for user's current location marker
 * Uses divIcon for custom styling with gradient and shadow
 */
const userLocationIcon = L.divIcon({
  className: "user-location-icon",
  html: `<div style="
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      border: 2px solid rgba(255,255,255,0.85);
      background: linear-gradient(135deg, #0ea5e9, #2563eb);
      box-shadow: 0 0 12px rgba(14,165,233,0.65);
    "></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

// Default icon configuration for POIs without specific type
const DEFAULT_ICON_CONFIG = {
  image: forestIcon,
  color: "#8b5e34", // brown (client rule: no red)
};

// Icon configurations mapped to POI types
// Each type has custom image and color for visual distinction
const ICON_CONFIGS = {
  trailhead: {
    image: hikingIcon,
    color: "#1f4e79", // navy (client rule: no green)
  },
  farmhouse: {
    image: farmIcon,
    color: "#8b5cf6",
  },
  well: {
    image: wellIcon,
    color: "#3b82f6",
  },
  sitting: {
    image: sittingIcon,
    color: "#f59e0b",
  },
  "yellow-birch": {
    image: birchIcon,
    color: "#ca8a04", // birch yellow (client rule: no green)
  },
  exercise: {
    image: hikingIcon,
    color: "#0ea5e9",
  },
  telephone: {
    image: sittingIcon,
    color: "#f97316",
  },
  labyrinth: {
    image: forestIcon,
    color: "#6366f1", // indigo (client rule: no green)
  },
};

// ============================================================================
// Constants
// ============================================================================

// Map view modes: overview shows all areas, trail focuses on trail path
const VIEW_MODES = {
  OVERVIEW: "overview",
  TRAIL: "trail",
  TREES: "trees",
};

// Offset for navigation bar height (prevents map from being hidden behind nav)
const NAV_LAYOUT_OFFSET_PX = 160;

// Styling for different conservation areas on map
const AREA_STYLES = {
  rewildingArea: {
    stroke: "#7c5a3a", // brown (client rule: no green)
    fill: "rgba(160, 120, 80, 0.28)",
    label: "Rewilding Area",
  },
  yellowBirchArea: {
    stroke: "#ca8a04",
    fill: "rgba(250, 204, 21, 0.25)",
    label: "Yellow Birch Area",
  },
  wetlandArea: {
    stroke: "#0ea5e9",
    fill: "rgba(14, 165, 233, 0.18)",
    label: "Wetland Area",
  },
};

// Ordered list of POI IDs along the trail route
// Used to filter and display trail markers in sequence
const TRAIL_POI_IDS = [
  "trailhead",
  "well1",
  "exercise-bar",
  "farmhouse",
  "sitting",
  "yellow-birch",
  "telephone-2",
  "labyrinth",
];

// ============================================================================
// Error Boundary Component
// ============================================================================

/**
 * ErrorBoundary - Catches runtime errors in map component and displays on-screen
 * Prevents entire app from crashing if map initialization or geolocation fails
 * Displays error message in red box for debugging
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { err: null };
  }
  static getDerivedStateFromError(error) {
    return { err: error };
  }
  componentDidCatch(error, info) {
    console.error("Sitemap runtime error:", error, info);
  }
  render() {
    if (this.state.err) {
      return (
        <div style={{ padding: 16, color: "#1d324c", background: "#f0f5fa" }}>
          <strong>Map error:</strong> {String(this.state.err?.message || this.state.err)}
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// Leaflet Icon Configuration
// ============================================================================

/**
 * Configure default Leaflet marker icons from CDN
 * Prevents missing icon errors when Leaflet tries to load default markers
 * Safe check ensures L.Icon exists before accessing
 */
if (L?.Icon?.Default) {
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  });
}

/**
 * Create custom Leaflet icon for POI markers
 * Uses divIcon with HTML/CSS for custom styling per POI type
 * @param {string} type - POI type (trailhead, well, farmhouse, etc.)
 * @returns {L.DivIcon} Leaflet divIcon instance
 */
const createCustomIcon = (type) => {
  const config = ICON_CONFIGS[type] || DEFAULT_ICON_CONFIG;

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="
      background-color: ${config.color};
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 3px solid white;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      overflow: hidden;
    ">
      <img src="${config.image}" alt="${type}" style="
        width: 24px;
        height: 24px;
        object-fit: cover;
        border-radius: 50%;
      " />
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

/**
 * Leaflet icon for a Talking Tree marker. Found trees get a solid blue ring,
 * trees not found yet get a dashed one (client rule: no red or green).
 * @param {boolean} found - whether the visitor already has this tree's stamp
 * @returns {L.DivIcon}
 */
const createTreeIcon = (found) =>
  L.divIcon({
    className: "custom-div-icon talking-tree-icon",
    html: `<div style="
      background-color: ${found ? "#335d8c" : "#ca8a04"};
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 3px ${found ? "solid" : "dashed"} white;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.35);
      overflow: hidden;
    ">
      <img src="${birchIcon}" alt="" style="width: 26px; height: 26px; object-fit: cover; border-radius: 50%;" />
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

/* --------------- Disable Interactions --------------- */
function DisableInteractions() {
  const map = useMapEvents({});
  map.dragging.disable();
  map.doubleClickZoom.disable();
  map.scrollWheelZoom.disable();
  map.boxZoom.disable();
  map.keyboard.disable();
  map.touchZoom.disable();
  if (map.zoomControl) map.zoomControl.remove();
  return null;
}

/* --------------- Type guards --------------- */
function isLatLngPair(pair) {
  return (
    Array.isArray(pair) &&
    pair.length === 2 &&
    typeof pair[0] === "number" &&
    typeof pair[1] === "number"
  );
}

/**
 * Sanitize polygon coordinates by filtering invalid points
 * Prevents map rendering errors from malformed coordinate data
 * @param {Array} poly - Array of coordinate pairs
 * @returns {Array} Cleaned array of valid [lat, lng] pairs
 */
function sanitizePolygonCoords(poly) {
  if (!Array.isArray(poly)) return [];
  const cleaned = poly.filter(isLatLngPair);
  if (cleaned.length !== poly.length) {
    console.warn("Polygon had invalid points; filtered some out.");
  }
  return cleaned;
}

// ============================================================================
// Sitemap Component
// ============================================================================

/**
 * Sitemap Component - Interactive trail map with geolocation and proximity audio
 * Features static map view, real-time user tracking, and Talking Trees (3m proximity)
 * @returns {JSX.Element}
 */
export default function Sitemap({ dark = false }) {
  const { t } = useLanguage();

  // Stop names and popup text come from map.pois.<id> in the locale files when available,
  // otherwise from map.json (so new stops still show up before they are translated)
  const poiText = (poi, field) => {
    const key = `map.pois.${poi.id}.${field}`;
    const value = t(key);
    return value === key ? poi[field] : value;
  };
  // ============================================================================
  // State Management
  // ============================================================================

  // Detect mobile viewport for responsive layout adjustments
  const [isMobile, setIsMobile] = useState(false);
  // Current map view mode (overview or trail-focused)
  const [viewMode, setViewMode] = useState(VIEW_MODES.OVERVIEW);
  // Track when Leaflet map instance is ready for interaction
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef(null);

  // ============================================================================
  // Side Effects
  // ============================================================================

  /**
   * Detect mobile viewport and update state on resize
   * 720px breakpoint matches Tailwind's md breakpoint
   */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 720);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Run once on mount, cleanup on unmount

  /**
   * Store Leaflet map instance reference when map is created
   * Allows programmatic map control (zoom, pan, etc.)
   */
  const handleMapCreated = (mapInstance) => {
    mapRef.current = mapInstance;
    setMapReady(true);
  };

  // ============================================================================
  // Data Processing (Memoized)
  // ============================================================================

  /**
   * Extract and sanitize site border polygon from map data
   * Multiple fallback paths handle different data structure versions
   * Memoized to avoid recalculation on every render
   */
  const siteBorder = useMemo(() => {
    const raw = mapData?.areas?.siteBorder || mapData?.siteBorder || mapData?.border || [];
    const cleaned = sanitizePolygonCoords(raw);
    if (!cleaned.length && raw?.length) {
      console.warn("siteBorder provided but contained no valid [lat,lng] pairs.");
    }
    return cleaned;
  }, []); // Process once on mount

  /**
   * Process conservation areas from map data
   * Filters out siteBorder and invalid entries, applies styling
   * Memoized to avoid recalculation on every render
   */
  const areas = useMemo(() => {
    const rawAreas = mapData?.areas || {};
    const areaEntries = Object.entries(rawAreas).filter(([key, value]) =>
      key !== 'siteBorder' && Array.isArray(value)
    );

    return areaEntries.map(([key, coords]) => ({
      id: key,
      name:
        AREA_STYLES[key]?.label ||
        key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()),
      style: AREA_STYLES[key] || {
        stroke: "#7c5a3a", // brown (client rule: no green)
        fill: "rgba(160, 120, 80, 0.15)",
      },
      coords: sanitizePolygonCoords(coords),
    })).filter((a) => a.coords.length > 0);
  }, []); // Process once on mount

  /**
   * Process points of interest (POIs) from map data
   * Validates coordinates and audio sources, filters invalid entries
   * Memoized to avoid recalculation on every render
   */
  const pois = useMemo(() => {
    const rawPois = Array.isArray(mapData?.pois) ? mapData.pois : [];
    const cleaned = rawPois.filter(
      (p) =>
        typeof p?.name === "string" &&
        typeof p?.lat === "number" &&
        typeof p?.lng === "number"
    );
    if (cleaned.length !== rawPois.length) {
      console.warn("Some POIs were invalid and were filtered out.");
    }
    return cleaned.map((poi) => {
      const audio =
        typeof poi.audioSrc === "string" && poi.audioSrc.trim().length
          ? poi.audioSrc
          : null;
      return { ...poi, audioSrc: audio };
    });
  }, []); // Process once on mount

  /**
   * Calculate map center point
   * Uses explicit center if provided, otherwise falls back to first border point or first POI
   * Final fallback is conservation site coordinates
   */
  const center = useMemo(() => {
    const c = mapData?.center;
    if (c && typeof c.lat === "number" && typeof c.lng === "number") {
      return [c.lat, c.lng];
    }
    if (siteBorder.length) return [siteBorder[0][0], siteBorder[0][1]];
    if (pois.length) return [pois[0].lat, pois[0].lng];
    // Fallback: conservation site coordinates (71 St. Pauls Lane)
    return [44.623917, -63.920472];
  }, [siteBorder, pois]); // Recalculate if border or POIs change

  // ============================================================================
  // Geolocation State
  // ============================================================================

  // Track whether geolocation watch is active
  const [watching, setWatching] = useState(false);
  // Current user position from geolocation API
  const [userPos, setUserPos] = useState(null);
  // Store watchPosition ID for cleanup
  const watchIdRef = useRef(null);

  // Re-checks the position every few seconds, as a backup for phones and browsers
  // that don't report every move to watchPosition
  const pollRef = useRef(null);

  const startWatch = () => {
    if (!("geolocation" in navigator)) {
      console.warn("Geolocation not available.");
      return;
    }
    // Pressing Locate again restarts tracking instead of being ignored
    if (watchIdRef.current != null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    if (pollRef.current) clearInterval(pollRef.current);

    const onPosition = (pos) => {
      const { latitude, longitude } = pos.coords;
      setUserPos((prev) =>
        prev && prev.lat === latitude && prev.lng === longitude
          ? prev
          : { lat: latitude, lng: longitude }
      );
    };
    const onError = (err) => {
      console.warn("Geolocation error:", err);
    };
    const options = { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 };

    watchIdRef.current = navigator.geolocation.watchPosition(onPosition, onError, options);
    navigator.geolocation.getCurrentPosition(onPosition, onError, options);
    pollRef.current = setInterval(() => {
      navigator.geolocation.getCurrentPosition(onPosition, onError, options);
    }, 5000);
    setWatching(true);
  };


  const stopWatch = () => {
    if (watchIdRef.current != null && navigator.geolocation.clearWatch) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    watchIdRef.current = null;
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = null;
    setWatching(false);
    setUserPos(null);
    setClosestPoi3m(null);
    setNearTree(null);
  };
  // Stop GPS tracking when the visitor leaves the map page
  useEffect(
    () => () => {
      if (watchIdRef.current != null) navigator.geolocation?.clearWatch(watchIdRef.current);
      if (pollRef.current) clearInterval(pollRef.current);
    },
    []
  );


  /* ------- Talking Trees (3 m / 15 s) ------- */
  const [closestPoi3m, setClosestPoi3m] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lastCheckedAt, setLastCheckedAt] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onEnded = () => {
      stopAudio(audio);
      setIsPlaying(false);
    };

    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("ended", onEnded);
      stopAudio(audio);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!watching || !userPos) {
      setClosestPoi3m(null);
      return;
    }
    const scan = () => {
      try {
        const res = getClosestPoiWithinRadius(pois, userPos, 3.0);
        setClosestPoi3m(res);
        setLastCheckedAt(new Date());
      } catch (e) {
        console.error("Scan error:", e);
      }
    };
    scan();
    const id = setInterval(scan, 15000);
    return () => clearInterval(id);
  }, [watching, userPos, pois]);

  const handlePlayPoiAudio = async () => {
    if (!closestPoi3m?.poi?.audioSrc || !audioRef.current) return;

    const audio = audioRef.current;

    try {
      stopAudio(audio);
      audio.src = closestPoi3m.poi.audioSrc;

      setIsPlaying(true);

      await playAudio(audio, () => {
        setIsPlaying(false);
      });
    } catch (e) {
      console.warn("Audio error:", e);
      setIsPlaying(false);
    }
  };

  const handleStopAudio = () => {
    if (!audioRef.current) return;
    stopAudio(audioRef.current);
    setIsPlaying(false);
  };

  /* ------- Talking Trees (own view, separate from the trail stops) ------- */
  const trees = useMemo(() => {
    const raw = Array.isArray(talkingTreesData?.trees) ? talkingTreesData.trees : [];
    return raw.filter(
      (tree) =>
        typeof tree?.id === "string" &&
        typeof tree?.lat === "number" &&
        typeof tree?.lng === "number"
    );
  }, []);
  const treeIds = useMemo(() => trees.map((tree) => tree.id), [trees]);
  const triggerMeters = Number(talkingTreesData?.triggerMeters) || 10;
  const treeName = (id) => t(`talkingTrees.trees.${id}.name`);

  // Stamps game: which trees this visitor has found
  const { stamps, addStamp, resetStamps, hasStamp, allFound } = useTreeStamps(treeIds);
  // Tree whose card is open (by GPS, QR code, marker or stamp)
  const [activeTreeId, setActiveTreeId] = useState(null);
  // Closest tree within range of the visitor's GPS position
  const [nearTree, setNearTree] = useState(null);
  // Last tree that GPS opened, so its card doesn't reopen on every GPS update
  const lastTreeRef = useRef(null);
  const activeTree = trees.find((tree) => tree.id === activeTreeId) || null;

  // Visitor reached a tree (GPS or QR): open its card and give the stamp
  const arriveAtTree = (id) => {
    if (!treeIds.includes(id)) return;
    setActiveTreeId(id);
    addStamp(id);
  };

  // Check the distance to every tree each time the GPS position changes
  useEffect(() => {
    if (!watching || !userPos) {
      setNearTree(null);
      lastTreeRef.current = null;
      return;
    }
    const res = getClosestPoiWithinRadius(trees, userPos, triggerMeters);
    setNearTree(res);
    const id = res?.poi?.id || null;
    if (id && id !== lastTreeRef.current) {
      arriveAtTree(id);
      // Short buzz on phones that support it (Android)
      if (navigator.vibrate) navigator.vibrate(200);
    }
    lastTreeRef.current = id;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watching, userPos, trees, triggerMeters]);

  // QR codes link to /sitemap?tree=<id>: open that tree and give its stamp
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tree");
    if (id && treeIds.includes(id)) {
      setViewMode(VIEW_MODES.TREES);
      arriveAtTree(id);
      // Remove ?tree= so a page reload doesn't reopen the card
      window.history.replaceState(null, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ------- Inside / Near text ------- */
  const insideMsg = useMemo(() => {
    try {
      if (!userPos || !siteBorder.length) return null;
      const inside = pointInPolygon(userPos, siteBorder);
      if (inside) return "map.inside";
      const dist = distanceToPolygonMeters(userPos, siteBorder);
      if (dist <= 50) return "map.near";
      return null;
    } catch (e) {
      console.warn("Inside/near calc error:", e);
      return null;
    }
  }, [userPos, siteBorder]);

  const displayPois = useMemo(() => {
    if (viewMode === VIEW_MODES.TRAIL) {
      const filtered = pois.filter((poi) => TRAIL_POI_IDS.includes(poi.id));
      return filtered.length ? filtered : pois;
    }
    return pois;
  }, [pois, viewMode]);

  const computeBounds = (points) => {
    if (!points.length) return null;
    const lats = points.map((p) => p[0]);
    const lngs = points.map((p) => p[1]);
    return [
      [Math.min(...lats), Math.min(...lngs)],
      [Math.max(...lats), Math.max(...lngs)],
    ];
  };

  const activeBounds = useMemo(() => {
    if (viewMode === VIEW_MODES.TRAIL) {
      const points = displayPois.map((poi) => [poi.lat, poi.lng]);
      return computeBounds(points);
    }
    if (viewMode === VIEW_MODES.TREES) {
      return computeBounds(trees.map((tree) => [tree.lat, tree.lng]));
    }
    const points = [];
    if (Array.isArray(siteBorder) && siteBorder.length) {
      points.push(...siteBorder);
    }
    areas.forEach((area) => {
      if (Array.isArray(area.coords) && area.coords.length) {
        points.push(...area.coords);
      }
    });
    if (!points.length) {
      displayPois.forEach((poi) => points.push([poi.lat, poi.lng]));
    }
    return computeBounds(points);
  }, [viewMode, displayPois, trees, siteBorder, areas]);

  const displayCenter = useMemo(() => {
    const list = viewMode === VIEW_MODES.TREES ? trees : displayPois;
    if (!list.length) return null;
    const avgLat = list.reduce((acc, item) => acc + item.lat, 0) / list.length;
    const avgLng = list.reduce((acc, item) => acc + item.lng, 0) / list.length;
    return [avgLat, avgLng];
  }, [displayPois, trees, viewMode]);

  const mapHeight = useMemo(() => `calc(100vh - ${NAV_LAYOUT_OFFSET_PX}px)`, []);
  const boundsPadding = useMemo(() => {
    const base = viewMode === VIEW_MODES.TRAIL ? 24 : 48;
    const mobileBase = viewMode === VIEW_MODES.TRAIL ? 16 : 32;
    return isMobile ? [mobileBase, mobileBase] : [base, base];
  }, [isMobile, viewMode]);
  const modeButtonClass = (mode) =>
    [
      "px-4 py-1.5 text-sm sm:text-base font-semibold rounded-full transition-all duration-200",
      viewMode === mode
        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
        : "bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-900/60",
    ].join(" ");
  const overlayButtonStyle = {
    background: dark ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.65)",
    color: dark ? "#fef3c7" : "#0f172a",
    padding: "8px 18px",
    borderRadius: 9999,
    border: "1px solid rgba(255,255,255,0.5)",
    boxShadow: "0 12px 28px rgba(15,23,42,0.2)",
    backdropFilter: "blur(18px)",
    fontWeight: 400,
    fontSize: "0.875rem",
    letterSpacing: "0.02em",
  };
  const overlayDangerButtonStyle = {
    ...overlayButtonStyle,
    background: "rgba(51,93,140,0.95)", // accent blue (client rule: no red)
    border: "1px solid rgba(255,255,255,0.6)",
    color: "#ffffff",
  };
  const controlPositionStyle = isMobile
    ? {
      position: "absolute",
      left: "50%",
      bottom: 20,
      transform: "translateX(-50%)",
      zIndex: 10,
      display: "flex",
      gap: 8,
    }
    : {
      position: "absolute",
      left: 12,
      top: 12,
      zIndex: 10,
      display: "flex",
      gap: 8,
    };
  // Trail and Talking Trees both zoom in on their markers
  const isTrailMode = viewMode !== VIEW_MODES.OVERVIEW;
  const trailLineCoords = useMemo(() => {
    return TRAIL_POI_IDS.map((id) => {
      const poi = pois.find((p) => p.id === id);
      return poi ? [poi.lat, poi.lng] : null;
    }).filter(Boolean);
  }, [pois]);

  const legendTheme = useMemo(
    () =>
      dark
        ? {
            cardBg: "rgba(15,23,42,0.88)",
            cardBorder: "1px solid rgba(100,116,139,0.45)",
            cardShadow: "0 12px 32px rgba(0,0,0,0.35)",
            textColor: "#fef3c7", // pale yellow text in dark mode (client rule)
            headerColor: "#fef3c7",
          }
        : {
            cardBg: "rgba(255,255,255,0.85)",
            cardBorder: "1px solid rgba(255,255,255,0.6)",
            cardShadow: "0 12px 32px rgba(15,23,42,0.15)",
            textColor: "#0f172a",
            headerColor: "#0f172a",
          },
    [dark]
  );

  const mapLegendItems = [
    { label: "map.legend.siteBorder", stroke: "#000", variant: "line" },
    {
      label: "map.areas.rewildingArea",
      stroke: AREA_STYLES.rewildingArea.stroke,
      fill: AREA_STYLES.rewildingArea.fill,
    },
    {
      label: "map.areas.yellowBirchArea",
      stroke: AREA_STYLES.yellowBirchArea.stroke,
      fill: AREA_STYLES.yellowBirchArea.fill,
    },
    {
      label: "map.areas.wetlandArea",
      stroke: AREA_STYLES.wetlandArea.stroke,
      fill: AREA_STYLES.wetlandArea.fill,
    },
  ];

  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    const map = mapRef.current;
    setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 120);
  }, [mapReady, viewMode, isMobile]);

  useEffect(() => {
    if (!mapReady || !mapRef.current || !activeBounds) return;
    const map = mapRef.current;
    map.fitBounds(activeBounds, { padding: boundsPadding, animate: false });
    if (isTrailMode && displayCenter) {
      setTimeout(() => {
        if (!mapRef.current) return;
        const currentZoom =
          typeof map.getZoom === "function" ? map.getZoom() : map.getMaxZoom();
        const maxZoom =
          typeof map.getMaxZoom === "function" ? map.getMaxZoom() : 19;
        const desiredZoom = Math.min(currentZoom + 1.5, maxZoom - 0.5);
        map.setView(displayCenter, desiredZoom, { animate: false });
      }, 140);
    }
  }, [activeBounds, boundsPadding, isTrailMode, displayCenter, mapReady]);

  /* ------- Render ------- */
  return (
    <ErrorBoundary>
      <div
        className="relative w-full"
        style={{
          height: mapHeight,
          minHeight: mapHeight,
          maxHeight: mapHeight,
          overflow: "hidden",
        }}
      >
        {/* Mode toggle */}
        <div className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/40 bg-white/40 px-2 py-2 shadow-lg shadow-slate-900/10 backdrop-blur-2xl dark:border-slate-500/40 dark:bg-slate-900/40">
            <button
              type="button"
              className={modeButtonClass(VIEW_MODES.OVERVIEW)}
              onClick={() => setViewMode(VIEW_MODES.OVERVIEW)}
            >
              {t("map.overview")}
            </button>
            <button
              type="button"
              className={modeButtonClass(VIEW_MODES.TRAIL)}
              onClick={() => setViewMode(VIEW_MODES.TRAIL)}
            >
              {t("map.trail")}
            </button>
            <button
              type="button"
              className={modeButtonClass(VIEW_MODES.TREES)}
              onClick={() => setViewMode(VIEW_MODES.TREES)}
            >
              {t("talkingTrees.tab")}
            </button>
          </div>
        </div>

        {/* North arrow from /public/images */}
        <img
          src="/images/north-arrow.jpg"
          alt={t("map.northArrow")}
          style={{
            position: "absolute",
            right: 8,
            top: 8,
            height: 64,
            opacity: 0.9,
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 10,
          }}
        />

        {/* Controls */}
        <div style={controlPositionStyle}>
          <button onClick={startWatch} style={overlayButtonStyle}>
            {t("map.locate")}
          </button>
          <button onClick={stopWatch} style={overlayDangerButtonStyle}>
            {t("map.stop")}
          </button>
        </div>

        {/* Inside/Near notice */}
        {insideMsg && (
          <div
            style={{
              position: "absolute",
              left: 8,
              top: 56,
              zIndex: 10,
              background: dark ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.55)",
              color: dark ? "#fef3c7" : "#111",
              padding: 8,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.35)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 10px 30px rgba(15,23,42,0.18)",
            }}
          >
            {t(insideMsg)}
          </div>
        )}

        {/* STATIC MAP */}
        <MapContainer
          key={viewMode}
          center={center}
          bounds={activeBounds || undefined}
          boundsOptions={{ padding: boundsPadding }}
          style={{
            height: "100%",
            width: "100%",
            zIndex: 1,
          }}
          zoomControl={false}
          dragging={false}
          scrollWheelZoom={false}
          doubleClickZoom={false}
          touchZoom={false}
          boxZoom={false}
          keyboard={false}
          whenCreated={handleMapCreated}
        >
          <DisableInteractions />

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {/* Site border */}
          {viewMode === VIEW_MODES.OVERVIEW && siteBorder.length > 1 && (
            <Polyline
              positions={[...siteBorder, siteBorder[0]]}
              pathOptions={{ color: "#111", weight: 3, opacity: 1 }}
            >
              <Tooltip sticky direction="top">
                {t("map.siteBorderTooltip")}
              </Tooltip>
            </Polyline>
          )}

          {/* Areas */}
          {viewMode === VIEW_MODES.OVERVIEW &&
            areas.map((a) => (
              <Polygon
                key={a.id}
                positions={a.coords}
                pathOptions={{
                  color: a.style.stroke,
                  weight: 2.2,
                  fillColor: a.style.fill,
                  fillOpacity: 1,
                }}
              >
                <Tooltip sticky direction="center">
                  {t(`map.areas.${a.id}`)}
                </Tooltip>
              </Polygon>
            ))}

          {/* Trail line */}
          {viewMode === VIEW_MODES.TRAIL && trailLineCoords.length > 1 && (
            <Polyline
              positions={trailLineCoords}
              pathOptions={{ color: "#111", weight: 4, opacity: 0.9 }}
            />
          )}

          {/* POIs */}
          {viewMode !== VIEW_MODES.TREES && displayPois.map((p) => (
            <Marker
              key={p.id || `${p.lat},${p.lng}`}
              position={[p.lat, p.lng]}
              icon={createCustomIcon(p.type)}
            >
              <Popup>
                <div style={{ minWidth: '150px' }}>
                  <div style={{ fontWeight: 400, marginBottom: '8px', fontSize: '15px' }}>
                    {poiText(p, "name")}
                  </div>
                  {p.clickText && (
                    <div style={{ fontSize: 12, color: "#666", lineHeight: '1.4' }}>
                      {poiText(p, "clickText")}
                    </div>
                  )}
                  {p.audioSrc && (
                    <div style={{ marginTop: '8px', fontSize: 11, color: "#888" }}>
                      {t("map.audioAvailable")}
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Talking Trees */}
          {viewMode !== VIEW_MODES.TRAIL &&
            trees.map((tree) => (
              <Marker
                key={`tree-${tree.id}`}
                position={[tree.lat, tree.lng]}
                icon={createTreeIcon(hasStamp(tree.id))}
                eventHandlers={{ click: () => setActiveTreeId(tree.id) }}
                title={treeName(tree.id)}
              >
                <Tooltip direction="top" offset={[0, -16]}>
                  {treeName(tree.id)}
                </Tooltip>
              </Marker>
            ))}

          {/* User */}
          {userPos && (
            <>
              <Marker position={[userPos.lat, userPos.lng]} icon={userLocationIcon}>
                <Popup>{t("map.youAreHere")}</Popup>
              </Marker>
              <Circle
                center={[userPos.lat, userPos.lng]}
                radius={2}
                pathOptions={{ color: "#0ea5e9", weight: 1 }}
              />
            </>
          )}
        </MapContainer>

        {/* Trail stops panel (Trail and Overview views) */}
        {!activeTree && viewMode !== VIEW_MODES.TREES && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: isMobile ? 72 : 16,
              zIndex: 10,
              transform: "translateX(-50%)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.48)",
                backdropFilter: "blur(18px)",
                padding: 12,
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.45)",
                boxShadow: "0 12px 30px rgba(15,23,42,0.2)",
                pointerEvents: "auto",
              }}
            >
              {!closestPoi3m && (
                <div style={{ fontSize: 14, color: "#111" }}>
                  {t("map.moveCloser")}
                </div>
              )}
              {closestPoi3m && (
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ fontSize: 14, color: "#111" }}>
                    <strong>{poiText(closestPoi3m.poi, "name")}</strong>{" "}
                    <span style={{ color: "#6b7280" }}>
                      ({closestPoi3m.distance.toFixed(1)} m)
                    </span>
                  </div>
                  {!isPlaying ? (
                    <button
                      onClick={handlePlayPoiAudio}
                      style={{
                        background: "#335d8c", // accent blue, same as every button
                        color: "#fff",
                        padding: "6px 12px",
                        borderRadius: 6,
                      }}
                    >
                      {t("map.playAudio")}
                    </button>
                  ) : (
                    <button
                      onClick={handleStopAudio}
                      style={{
                        background: "#335d8c", // accent blue, same as every button
                        color: "#fff",
                        padding: "6px 12px",
                        borderRadius: 6,
                      }}
                    >
                      {t("map.stopAudio")}
                    </button>
                  )}
                </div>
              )}
              {lastCheckedAt && (
                <div style={{ marginTop: 4, fontSize: 11, color: "#6b7280" }}>
                  last check: {lastCheckedAt.toLocaleTimeString()}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Talking Trees: tree card (any view), or the stamps game in the Talking Trees view */}
        {(activeTree || viewMode === VIEW_MODES.TREES) && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: isMobile ? 72 : 16,
              zIndex: 30,
              transform: "translateX(-50%)",
              pointerEvents: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            {activeTree ? (
              <TreeCard
                tree={activeTree}
                stamped={hasStamp(activeTree.id)}
                onClose={() => setActiveTreeId(null)}
              />
            ) : (
              <>
                {watching && (
                  <div
                    data-testid="tree-distance"
                    className="pointer-events-auto rounded-full bg-white/90 px-4 py-1.5 text-sm text-slate-900 shadow dark:bg-slate-900/90 dark:text-slate-100"
                  >
                    {nearTree
                      ? `${treeName(nearTree.poi.id)} (${nearTree.distance.toFixed(1)} m)`
                      : t("talkingTrees.walkCloser")}
                  </div>
                )}
                <StampsPanel
                  trees={trees}
                  hasStamp={hasStamp}
                  count={stamps.length}
                  allFound={allFound}
                  onSelect={(id) => setActiveTreeId(id)}
                  onReset={resetStamps}
                />
              </>
            )}
          </div>
        )}

        {/* Legends */}
        {viewMode === VIEW_MODES.OVERVIEW && (
          <div
            style={{
              position: "absolute",
              right: 12,
              top: 100,
              zIndex: 20,
              padding: "12px 16px",
              borderRadius: 12,
              minWidth: 180,
              background: legendTheme.cardBg,
              border: legendTheme.cardBorder,
              boxShadow: legendTheme.cardShadow,
              color: legendTheme.textColor,
            }}
          >
            <div
              style={{
                fontWeight: 400,
                marginBottom: 8,
                fontSize: 14,
                color: legendTheme.headerColor,
              }}
            >
              {t("map.mapLegend")}
            </div>
            {mapLegendItems.map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 6,
                  fontSize: 13,
                  color: legendTheme.textColor,
                }}
              >
                {item.variant === "line" ? (
                  <span
                    style={{
                      width: 32,
                      height: 3,
                      borderRadius: 999,
                      backgroundColor: item.stroke,
                      boxShadow: dark ? "0 0 0 1px rgba(255,255,255,0.7)" : "none",
                      display: "inline-block",
                    }}
                  />
                ) : (
                  <span
                    style={{
                      width: 24,
                      height: 12,
                      borderRadius: 4,
                      border: `2px solid ${item.stroke}`,
                      background: item.fill,
                    }}
                  />
                )}
                {t(item.label)}
              </div>
            ))}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 4,
                fontSize: 13,
                color: legendTheme.textColor,
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  background: "#ca8a04",
                  border: "2px dashed #fff",
                  boxShadow: "0 0 0 1px rgba(0,0,0,0.25)",
                  display: "inline-block",
                }}
              />
              {t("talkingTrees.legendTitle")}
            </div>
          </div>
        )}

        {viewMode === VIEW_MODES.TRAIL && (
          <div
            style={{
              position: "absolute",
              right: 12,
              top: 100,
              zIndex: 20,
              padding: "12px 16px",
              borderRadius: 12,
              minWidth: 160,
              background: legendTheme.cardBg,
              border: legendTheme.cardBorder,
              boxShadow: legendTheme.cardShadow,
              color: legendTheme.textColor,
            }}
          >
            <div
              style={{
                fontWeight: 400,
                marginBottom: 8,
                fontSize: 14,
                color: legendTheme.headerColor,
              }}
            >
              {t("map.trailLegend")}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: legendTheme.textColor,
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 3,
                  background: "#000",
                  borderRadius: 999,
                  boxShadow: dark ? "0 0 0 1px rgba(255,255,255,0.7)" : "none",
                  display: "inline-block",
                }}
              />
              {t("map.mainTrail")}
            </div>
          </div>
        )}

        {viewMode === VIEW_MODES.TREES && (
          <div
            style={{
              position: "absolute",
              right: 12,
              top: 100,
              zIndex: 20,
              padding: "12px 16px",
              borderRadius: 12,
              minWidth: 160,
              background: legendTheme.cardBg,
              border: legendTheme.cardBorder,
              boxShadow: legendTheme.cardShadow,
              color: legendTheme.textColor,
            }}
          >
            <div style={{ marginBottom: 8, fontSize: 14, color: legendTheme.headerColor }}>
              {t("talkingTrees.legendTitle")}
            </div>
            {[
              { label: "talkingTrees.legendNotFound", color: "#ca8a04", border: "dashed" },
              { label: "talkingTrees.legendFound", color: "#335d8c", border: "solid" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 6,
                  fontSize: 13,
                  color: legendTheme.textColor,
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: item.color,
                    border: `2px ${item.border} #fff`,
                    boxShadow: "0 0 0 1px rgba(0,0,0,0.25)",
                    display: "inline-block",
                  }}
                />
                {t(item.label)}
              </div>
            ))}
          </div>
        )}

        {/* (Legend and trail timeline removed per request) */}
      </div>
    </ErrorBoundary>
  );
}
