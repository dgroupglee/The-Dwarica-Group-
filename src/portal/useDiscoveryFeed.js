import { useEffect, useMemo, useState } from 'react';
import { automobileCatalog, timepieceCatalog } from '../data/marketplaceCatalog';
import { getEngagementState } from '../lib/engagement';

function flattenAutos() {
  return automobileCatalog.flatMap((vehicle) => vehicle.variations.map((variation) => ({
    id: variation.id,
    reference: variation.id,
    brand: vehicle.brand,
    title: `${vehicle.model} ${variation.label}`,
    category: 'Automobiles',
    price: variation.price,
    descriptor: `${variation.color} / ${variation.mileage}`,
  })));
}

export function useDiscoveryFeed(affinity) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const onUpdate = () => setTick((value) => value + 1);
    window.addEventListener('dgroup-engagement', onUpdate);
    return () => window.removeEventListener('dgroup-engagement', onUpdate);
  }, []);
  return useMemo(() => {
    const engagement = getEngagementState();
    const band = engagement.inferredBand;
    const budget = band?.midpoint || affinity?.target_budget || null;
    const universe = [
      ...timepieceCatalog.filter((item) => item.price).map((item) => ({
        id: `disc-${item.id}`,
        sourceId: item.id,
        reference: item.model,
        brand: item.brand,
        title: item.model,
        category: item.category,
        price: item.price,
        descriptor: item.descriptor,
      })),
      ...flattenAutos(),
    ];
    const clickedIds = new Set((engagement.events || []).map((event) => event.itemId));
    const inBand = budget
      ? universe.filter((item) => item.price >= (band?.min || budget * 0.7) && item.price < (band?.max || budget * 1.4))
      : universe;
    const otherBrands = inBand.filter((item) => !clickedIds.has(item.sourceId) && !clickedIds.has(item.id));
    const diversified = [...otherBrands].sort((a, b) => {
      const brandPenalty = affinity?.topBrand && a.brand === affinity.topBrand ? 1 : 0;
      const brandPenaltyB = affinity?.topBrand && b.brand === affinity.topBrand ? 1 : 0;
      return brandPenalty - brandPenaltyB || Math.abs(a.price - (budget || 50000)) - Math.abs(b.price - (budget || 50000));
    });
    const feed = (diversified.length ? diversified : inBand).slice(0, 10).map((item) => ({
      ...item,
      lane: band ? `Within ${band.label}` : 'Awaiting budget-band signal',
    }));
    if (!feed.length) {
      return [{ id: 'discovery-empty', type: 'empty' }];
    }
    return feed.reduce((list, item, index) => {
      if (index === 3) list.push({ id: 'concierge-mid', type: 'concierge' });
      list.push(item);
      return list;
    }, []);
  }, [affinity, tick]);
}
