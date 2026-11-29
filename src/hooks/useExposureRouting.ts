// ============================================================
// src/hooks/useExposureRouting.ts
// Stateful lowest-exposure pathfinding & commute mode comparison
// ============================================================

import { useMemo, useState } from 'react';
import { ROUTE_SEGMENTS } from '../lib/constants/data';
import { dijkstraLowestExposure } from '../lib/compute/dijkstraRouter';
import { compareCommuteModes } from '../lib/compute/iaqAndCommute';

export function useExposureRouting() {
  const [origin, setOrigin] = useState('Home District');
  const [destination, setDestination] = useState('Civic Center');

  const optimalRoute = useMemo(
    () => dijkstraLowestExposure(ROUTE_SEGMENTS, origin, destination),
    [origin, destination],
  );

  const modeComparisons = useMemo(() => {
    const dist = optimalRoute?.totalDistanceKm || 4.5;
    const avgAqi = optimalRoute?.weightedAvgAqi || 110;
    return compareCommuteModes(dist, avgAqi);
  }, [optimalRoute]);

  return {
    origin,
    setOrigin,
    destination,
    setDestination,
    optimalRoute,
    modeComparisons,
  };
}
