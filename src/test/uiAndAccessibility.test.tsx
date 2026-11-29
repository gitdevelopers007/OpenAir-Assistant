import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('OpenAir Assistant UI, Sidebar Navigation & Accessibility', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ok: true,
        city: 'Delhi',
        state: 'Delhi',
        source: 'Open-Meteo Air Quality API (CAMS)',
        fetchedAt: '2026-11-29T11:00:00.000Z',
        current: {
          time: '2026-11-29T16:00',
          aqi: 164,
          pm25: 78.2,
          pm10: 140.5,
          no2: 45.1,
          ozone: 32.0,
        },
        hourly: [
          { time: '2026-11-29T14:00', aqi: 150, pm25: 62, pm10: 120, no2: 40, ozone: 35 },
          { time: '2026-11-29T16:00', aqi: 164, pm25: 78.2, pm10: 140.5, no2: 45.1, ozone: 32 },
        ],
      }),
    }) as unknown as typeof fetch;
  });

  it('renders OpenAir Assistant left sidebar without timer or medical disclaimer footer', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Delhi Index/i)).toBeInTheDocument());
    expect(screen.getByRole('heading', { name: /OpenAir Assistant/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Primary Sidebar/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose your city/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Household profile/i)).toBeInTheDocument();
    expect(screen.queryByText(/Not medical advice/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/live open methods/i)).not.toBeInTheDocument();
  });

  it('switches across all 6 renamed sidebar sections and updates CADR & pledges', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Delhi Index/i)).toBeInTheDocument());

    fireEvent.click(screen.getByRole('tab', { name: /Daylight Planner/i }));
    expect(screen.getByRole('heading', { name: /Daylight Planner/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Clean Route Finder/i }));
    expect(screen.getByRole('heading', { name: /Clean Route Finder/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Indoor Air Shield/i }));
    const areaInput = screen.getByLabelText(/Floor Area/i) as HTMLInputElement;
    fireEvent.change(areaInput, { target: { value: '240' } });
    expect(areaInput.value).toBe('240');

    fireEvent.click(screen.getByRole('tab', { name: /Neighborhood Action/i }));
    const joinButtons = screen.getAllByRole('button', { name: /Join Pledge/i });
    expect(joinButtons.length).toBeGreaterThan(0);
    fireEvent.click(joinButtons[0]);
    expect(screen.getAllByRole('button', { name: /Joined/i }).length).toBeGreaterThan(1);

    fireEvent.click(screen.getByRole('tab', { name: /City Benchmark/i }));
    await waitFor(() => expect(screen.getAllByText(/164 AQI/i).length).toBeGreaterThan(0));
    expect(screen.getByRole('heading', { name: /City Benchmark/i })).toBeInTheDocument();
  });

  it('switches UI to Hindi and opens the pre-built Demo Guide Bot', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Delhi Index/i)).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: 'हिन्दी' }));
    expect(screen.getByRole('heading', { name: /स्वच्छ वायु मार्गदर्शिका/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /उपयोग गाइड/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /मैं अपने शहर का AQI कैसे देखूं/i }));
    expect(screen.getByText(/48 शहरों में से एक चुनें/i)).toBeInTheDocument();
  });
});
