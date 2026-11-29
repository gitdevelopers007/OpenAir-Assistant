// ============================================================
// src/lib/compute/dijkstraRouter.ts
// Dijkstra lowest-exposure pathfinding across urban corridors
// ============================================================

import type { RouteSegment } from '../../types';

export interface OptimalRouteResult {
  path: string[];
  segments: RouteSegment[];
  totalDistanceKm: number;
  weightedAvgAqi: number;
}

export function dijkstraLowestExposure(
  segments: readonly RouteSegment[],
  startNode: string,
  endNode: string,
): OptimalRouteResult | null {
  const nodes = new Set<string>();
  const adjacency = new Map<string, Array<{ to: string; weight: number; seg: RouteSegment }>>();

  for (const seg of segments) {
    nodes.add(seg.from);
    nodes.add(seg.to);
    const weight = seg.distanceKm * Math.max(1, seg.avgAqi);

    const fromList = adjacency.get(seg.from) ?? [];
    fromList.push({ to: seg.to, weight, seg });
    adjacency.set(seg.from, fromList);

    const toList = adjacency.get(seg.to) ?? [];
    toList.push({ to: seg.from, weight, seg });
    adjacency.set(seg.to, toList);
  }

  if (!nodes.has(startNode) || !nodes.has(endNode)) return null;
  if (startNode === endNode) {
    return { path: [startNode], segments: [], totalDistanceKm: 0, weightedAvgAqi: 0 };
  }

  const dist = new Map<string, number>();
  const prev = new Map<string, { node: string; seg: RouteSegment }>();
  const unvisited = new Set<string>(nodes);

  for (const n of nodes) dist.set(n, Infinity);
  dist.set(startNode, 0);

  while (unvisited.size > 0) {
    let current: string | null = null;
    let bestDist = Infinity;
    for (const candidate of unvisited) {
      const d = dist.get(candidate) ?? Infinity;
      if (d < bestDist) {
        bestDist = d;
        current = candidate;
      }
    }

    if (current === null || current === endNode || bestDist === Infinity) break;
    unvisited.delete(current);

    for (const edge of adjacency.get(current) ?? []) {
      if (!unvisited.has(edge.to)) continue;
      const alt = bestDist + edge.weight;
      if (alt < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, alt);
        prev.set(edge.to, { node: current, seg: edge.seg });
      }
    }
  }

  if (!prev.has(endNode)) return null;

  const path: string[] = [];
  const usedSegments: RouteSegment[] = [];
  let step: string | undefined = endNode;

  while (step) {
    path.unshift(step);
    const parent = prev.get(step);
    if (!parent) break;
    usedSegments.unshift(parent.seg);
    step = parent.node;
  }

  const totalDistanceKm = Number(usedSegments.reduce((acc, s) => acc + s.distanceKm, 0).toFixed(2));
  const weightedSum = usedSegments.reduce((acc, s) => acc + s.distanceKm * s.avgAqi, 0);
  const weightedAvgAqi = totalDistanceKm > 0 ? Math.round(weightedSum / totalDistanceKm) : 0;

  return { path, segments: usedSegments, totalDistanceKm, weightedAvgAqi };
}
