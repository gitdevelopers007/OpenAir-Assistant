export type AqiCategory =
  | 'Good'
  | 'Moderate'
  | 'Unhealthy for Sensitive Groups'
  | 'Unhealthy'
  | 'Very Unhealthy'
  | 'Hazardous';

export type LanguageCode = 'en' | 'hi';

export type SidebarSectionId =
  | 'air-pulse'
  | 'daylight-planner'
  | 'clean-routes'
  | 'indoor-shield'
  | 'civic-hub'
  | 'city-compare';

export type HouseholdGroup = 'general' | 'child' | 'elderly' | 'sensitive';

export interface HourlyReading {
  readonly time: string;
  readonly aqi: number | null;
  readonly pm25: number | null;
  readonly pm10: number | null;
  readonly no2: number | null;
  readonly ozone: number | null;
}

export interface DailyOutlook {
  readonly date: string;
  readonly minAqi: number;
  readonly avgAqi: number;
  readonly maxAqi: number;
}

export interface CityAqiResponse {
  readonly ok: true;
  readonly city: string;
  readonly state: string;
  readonly source: string;
  readonly fetchedAt: string;
  readonly current: {
    readonly time: string;
    readonly aqi: number;
    readonly pm25: number | null;
    readonly pm10: number | null;
    readonly no2: number | null;
    readonly ozone: number | null;
  };
  readonly hourly: readonly HourlyReading[];
  readonly outlook?: readonly DailyOutlook[];
}

export interface UrbanZone {
  zoneId: string;
  zoneName: string;
  latitude: number;
  longitude: number;
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  temperatureC: number;
  windSpeedKmh: number;
  humidityPercent: number;
  inversionRisk: boolean;
  dominantPollutant: 'PM2.5' | 'PM10' | 'NO2' | 'O3';
  trend24h: number[];
}

export interface PersonaProfile {
  id: string;
  name: string;
  subCategory: 'respiratory' | 'elderly' | 'pediatric' | 'outdoor-worker' | 'commuter';
  description: string;
  sensitivityLevel: 'high' | 'moderate' | 'standard';
  preferredStartHour: number;
  preferredEndHour: number;
}

export interface HourlyRoutineSlot {
  hour: number;
  timeLabel: string;
  activity: string;
  recommendation: 'safe-outdoor' | 'moderate-caution' | 'indoor-only' | 'mask-required';
  predictedAQI: number;
  smogDispersionFactor: number;
  inversionLikelihood: 'low' | 'moderate' | 'high';
  healthImpactNotes: string;
  environmentalOffsetNotes: string;
}

export interface AirRoutinePlan {
  generatedAt: number;
  persona: string;
  optimalOutdoorWindow: { startHour: number; endHour: number; rationale: string };
  hourlySchedule: HourlyRoutineSlot[];
  totalExposureScore: number;
  carbonOffsetKg: number;
  generalAdvice: string[];
}

export interface RouteSegment {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  avgAqi: number;
  pm25Exposure: number;
  corridorType: 'green-belt' | 'arterial-road' | 'residential-lane' | 'metro-corridor';
}

export interface RouteComparisonResult {
  mode: 'walking' | 'cycling' | 'bus' | 'metro' | 'car';
  label: string;
  durationMinutes: number;
  inhaledDoseUg: number;
  carbonEmissionKg: number;
  healthRiskRating: 'Low' | 'Moderate' | 'High' | 'Extreme';
  recommended: boolean;
  maskRequired: boolean;
}

export interface DiyHackGuide {
  id: string;
  title: string;
  costEstimate: string;
  efficiencyRating: string;
  materials: string[];
  steps: string[];
}

export interface CommunityPledge {
  id: string;
  title: string;
  description: string;
  category: 'mobility' | 'energy' | 'advocacy' | 'monitoring';
  participantsCount: number;
  co2SavedKgPerWeek: number;
  isJoined: boolean;
}

export interface EmergencyAdvisory {
  id: string;
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  affectedZones: string[];
  issuedAt: number;
}
