import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { dijkstraLowestExposure } from '../lib/compute/dijkstraRouter';
import { ROUTE_SEGMENTS } from '../lib/constants/data';
import { useExposureRouting } from '../hooks/useExposureRouting';

describe('dijkstraLowestExposure', () => {
  it('selects the greenway corridor instead of the high-pollution highway', () => {
    const result = dijkstraLowestExposure(ROUTE_SEGMENTS, 'Home District', 'Metro Interchange');
    expect(result).not.toBeNull();
    expect(result!.path).toEqual(['Home District', 'Greenway Trail', 'Metro Interchange']);
    expect(result!.weightedAvgAqi).toBeLessThan(120);
  });

  it('handles identical origin and destination cleanly', () => {
    const result = dijkstraLowestExposure(ROUTE_SEGMENTS, 'Civic Center', 'Civic Center');
    expect(result).toEqual({
      path: ['Civic Center'],
      segments: [],
      totalDistanceKm: 0,
      weightedAvgAqi: 0,
    });
  });

  it('returns null for unknown nodes', () => {
    expect(dijkstraLowestExposure(ROUTE_SEGMENTS, 'Unknown', 'Civic Center')).toBeNull();
  });
});

describe('useExposureRouting hook', () => {
  it('updates route path and mode comparisons when origin or destination changes', () => {
    const { result } = renderHook(() => useExposureRouting());
    expect(result.current.optimalRoute?.path[0]).toBe('Home District');

    act(() => {
      result.current.setDestination('Tech Hub');
    });

    expect(result.current.optimalRoute?.path.at(-1)).toBe('Tech Hub');
    expect(result.current.modeComparisons.length).toBeGreaterThanOrEqual(5);
  });
});
