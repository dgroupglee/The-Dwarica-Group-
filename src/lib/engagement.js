import { recordActivity, supabase } from '../utils/supabaseClient';

const STORAGE_KEY = 'dgroup_engagement';

export const PRICE_BANDS = [
  { id: '25k', label: '$15k–$35k', min: 15000, max: 35000, midpoint: 25000 },
  { id: '50k', label: '$35k–$65k', min: 35000, max: 65000, midpoint: 50000 },
  { id: '80k', label: '$65k–$100k', min: 65000, max: 100000, midpoint: 80000 },
  { id: '140k', label: '$100k–$180k', min: 100000, max: 180000, midpoint: 140000 },
  { id: '250k', label: '$180k–$320k', min: 180000, max: 320000, midpoint: 250000 },
  { id: '400k', label: '$320k+', min: 320000, max: Number.POSITIVE_INFINITY, midpoint: 400000 },
];

export function bandForPrice(price) {
  const value = Number(price);
  if (!Number.isFinite(value)) return null;
  return PRICE_BANDS.find((band) => value >= band.min && value < band.max) || PRICE_BANDS[PRICE_BANDS.length - 1];
}

function readLocal() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function writeLocal(payload) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

export function logEngagement({ userId, itemId, action, brand, price, category }) {
  const previous = readLocal();
  const events = [...(previous.events || []), {
    itemId,
    action,
    brand,
    price: Number(price) || null,
    category,
    at: Date.now(),
  }].slice(-120);
  const counts = { ...(previous.bandCounts || {}) };
  const band = bandForPrice(price);
  if (band && (action === 'view' || action === 'click')) {
    counts[band.id] = (counts[band.id] || 0) + 1;
  }
  const inferredBandId = Object.entries(counts).sort((a, b) => b[1] - a[1]).find(([, count]) => count >= 3)?.[0] || null;
  const next = { events, bandCounts: counts, inferredBandId, updatedAt: Date.now() };
  writeLocal(next);
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('dgroup-engagement'));
  if (userId) {
    const detail = { brand, price, category, band: band?.id };
    Promise.all([
      recordActivity(userId, action, itemId, JSON.stringify(detail)),
      supabase.from('member_events').insert({ user_id: userId, item_id: itemId, category, price: Number(price) || null, price_band: band?.id || null, action, metadata: detail }),
    ]).catch(() => undefined);
  }
  return next;
}

export function getEngagementState() {
  const stored = readLocal();
  const inferred = PRICE_BANDS.find((band) => band.id === stored.inferredBandId) || null;
  return { ...stored, inferredBand: inferred };
}
