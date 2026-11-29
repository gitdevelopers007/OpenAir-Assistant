// ============================================================
// src/lib/constants/data.ts
// Authoritative client datasets for OpenAir Assistant
// ============================================================

import type {
  CommunityPledge,
  DiyHackGuide,
  EmergencyAdvisory,
  HouseholdGroup,
  PersonaProfile,
  RouteSegment,
  UrbanZone,
} from '../../types';

export interface CityOption {
  readonly name: string;
  readonly state: string;
}

export const INDIAN_CITIES: readonly CityOption[] = [
  { name: 'Agra', state: 'Uttar Pradesh' },
  { name: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Aizawl', state: 'Mizoram' },
  { name: 'Ajmer', state: 'Rajasthan' },
  { name: 'Amritsar', state: 'Punjab' },
  { name: 'Aurangabad', state: 'Maharashtra' },
  { name: 'Bengaluru', state: 'Karnataka' },
  { name: 'Bhopal', state: 'Madhya Pradesh' },
  { name: 'Bhubaneswar', state: 'Odisha' },
  { name: 'Chandigarh', state: 'Chandigarh' },
  { name: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Coimbatore', state: 'Tamil Nadu' },
  { name: 'Dehradun', state: 'Uttarakhand' },
  { name: 'Delhi', state: 'Delhi' },
  { name: 'Dhanbad', state: 'Jharkhand' },
  { name: 'Faridabad', state: 'Haryana' },
  { name: 'Ghaziabad', state: 'Uttar Pradesh' },
  { name: 'Gorakhpur', state: 'Uttar Pradesh' },
  { name: 'Gurugram', state: 'Haryana' },
  { name: 'Guwahati', state: 'Assam' },
  { name: 'Gwalior', state: 'Madhya Pradesh' },
  { name: 'Hyderabad', state: 'Telangana' },
  { name: 'Imphal', state: 'Manipur' },
  { name: 'Indore', state: 'Madhya Pradesh' },
  { name: 'Jabalpur', state: 'Madhya Pradesh' },
  { name: 'Jaipur', state: 'Rajasthan' },
  { name: 'Jalandhar', state: 'Punjab' },
  { name: 'Jammu', state: 'Jammu and Kashmir' },
  { name: 'Jodhpur', state: 'Rajasthan' },
  { name: 'Kanpur', state: 'Uttar Pradesh' },
  { name: 'Kochi', state: 'Kerala' },
  { name: 'Kolkata', state: 'West Bengal' },
  { name: 'Lucknow', state: 'Uttar Pradesh' },
  { name: 'Ludhiana', state: 'Punjab' },
  { name: 'Madurai', state: 'Tamil Nadu' },
  { name: 'Meerut', state: 'Uttar Pradesh' },
  { name: 'Mumbai', state: 'Maharashtra' },
  { name: 'Mysuru', state: 'Karnataka' },
  { name: 'Nagpur', state: 'Maharashtra' },
  { name: 'Nashik', state: 'Maharashtra' },
  { name: 'Noida', state: 'Uttar Pradesh' },
  { name: 'Patna', state: 'Bihar' },
  { name: 'Pune', state: 'Maharashtra' },
  { name: 'Raipur', state: 'Chhattisgarh' },
  { name: 'Ranchi', state: 'Jharkhand' },
  { name: 'Surat', state: 'Gujarat' },
  { name: 'Thiruvananthapuram', state: 'Kerala' },
  { name: 'Varanasi', state: 'Uttar Pradesh' },
];

export const HOUSEHOLD_PROFILES: ReadonlyArray<{
  readonly id: HouseholdGroup;
  readonly label: string;
  readonly detail: string;
}> = [
  { id: 'general', label: 'Standard Adult', detail: 'Typical healthy adult baseline' },
  { id: 'child', label: 'Child / School-Age', detail: 'Shorter outdoor intervals & school play guidance' },
  { id: 'elderly', label: 'Older Adult (65+)', detail: 'Conservative exposure limits & calm-hour care' },
  { id: 'sensitive', label: 'Respiratory Sensitive', detail: 'Asthma, cardiac, or allergy protection' },
];

export const DEFAULT_ZONES: UrbanZone[] = [
  {
    zoneId: 'central-core',
    zoneName: 'Central Civic Core',
    latitude: 28.6139,
    longitude: 77.209,
    aqi: 168,
    pm25: 82.4,
    pm10: 148.0,
    no2: 54.2,
    o3: 38.0,
    temperatureC: 19,
    windSpeedKmh: 7.4,
    humidityPercent: 62,
    inversionRisk: true,
    dominantPollutant: 'PM2.5',
    trend24h: [195, 188, 179, 172, 165, 158, 150, 142, 138, 146, 160, 168],
  },
  {
    zoneId: 'green-park-belt',
    zoneName: 'Green Park Belt',
    latitude: 28.592,
    longitude: 77.219,
    aqi: 112,
    pm25: 40.5,
    pm10: 88.0,
    no2: 26.8,
    o3: 44.0,
    temperatureC: 20,
    windSpeedKmh: 11.2,
    humidityPercent: 56,
    inversionRisk: false,
    dominantPollutant: 'PM2.5',
    trend24h: [130, 126, 120, 115, 108, 102, 96, 94, 98, 104, 109, 112],
  },
  {
    zoneId: 'industrial-east',
    zoneName: 'East Freight Corridor',
    latitude: 28.638,
    longitude: 77.285,
    aqi: 224,
    pm25: 138.6,
    pm10: 230.0,
    no2: 72.1,
    o3: 31.0,
    temperatureC: 18,
    windSpeedKmh: 5.1,
    humidityPercent: 68,
    inversionRisk: true,
    dominantPollutant: 'PM2.5',
    trend24h: [248, 240, 232, 228, 220, 210, 198, 194, 202, 212, 218, 224],
  },
  {
    zoneId: 'riverfront-west',
    zoneName: 'Riverfront Promenade',
    latitude: 28.605,
    longitude: 77.175,
    aqi: 94,
    pm25: 32.4,
    pm10: 71.0,
    no2: 22.0,
    o3: 49.0,
    temperatureC: 21,
    windSpeedKmh: 13.5,
    humidityPercent: 52,
    inversionRisk: false,
    dominantPollutant: 'PM10',
    trend24h: [110, 106, 102, 98, 92, 86, 82, 80, 84, 88, 91, 94],
  },
];

export const PERSONA_PROFILES: PersonaProfile[] = [
  {
    id: 'respiratory-care',
    name: 'Respiratory Care',
    subCategory: 'respiratory',
    description: 'Strict PM2.5 threshold alerts and indoor-first morning schedules.',
    sensitivityLevel: 'high',
    preferredStartHour: 12,
    preferredEndHour: 16,
  },
  {
    id: 'school-commuter',
    name: 'School & Family',
    subCategory: 'pediatric',
    description: 'Balances school transit timing with safe afternoon outdoor play.',
    sensitivityLevel: 'high',
    preferredStartHour: 13,
    preferredEndHour: 17,
  },
  {
    id: 'senior-wellness',
    name: 'Senior Wellness',
    subCategory: 'elderly',
    description: 'Gentle midday strolls avoiding cold morning inversion spikes.',
    sensitivityLevel: 'high',
    preferredStartHour: 11,
    preferredEndHour: 15,
  },
  {
    id: 'daily-commuter',
    name: 'Daily Commuter',
    subCategory: 'commuter',
    description: 'Optimizes rail, bus, and cycling timing to reduce inhaled dose.',
    sensitivityLevel: 'moderate',
    preferredStartHour: 9,
    preferredEndHour: 18,
  },
  {
    id: 'outdoor-crew',
    name: 'Outdoor Workforce',
    subCategory: 'outdoor-worker',
    description: 'Rest-break cadence and respirator checkpoints during peak dust hours.',
    sensitivityLevel: 'standard',
    preferredStartHour: 8,
    preferredEndHour: 17,
  },
];

export const ROUTE_SEGMENTS: RouteSegment[] = [
  { id: 's1', from: 'Home District', to: 'Greenway Trail', distanceKm: 1.8, avgAqi: 88, pm25Exposure: 29, corridorType: 'green-belt' },
  { id: 's2', from: 'Home District', to: 'Ring Highway', distanceKm: 1.5, avgAqi: 210, pm25Exposure: 118, corridorType: 'arterial-road' },
  { id: 's3', from: 'Greenway Trail', to: 'Metro Interchange', distanceKm: 2.2, avgAqi: 96, pm25Exposure: 34, corridorType: 'metro-corridor' },
  { id: 's4', from: 'Ring Highway', to: 'Metro Interchange', distanceKm: 1.7, avgAqi: 195, pm25Exposure: 105, corridorType: 'arterial-road' },
  { id: 's5', from: 'Metro Interchange', to: 'Civic Center', distanceKm: 2.6, avgAqi: 104, pm25Exposure: 38, corridorType: 'metro-corridor' },
  { id: 's6', from: 'Greenway Trail', to: 'University Campus', distanceKm: 2.4, avgAqi: 84, pm25Exposure: 26, corridorType: 'residential-lane' },
  { id: 's7', from: 'University Campus', to: 'Civic Center', distanceKm: 1.9, avgAqi: 108, pm25Exposure: 41, corridorType: 'residential-lane' },
  { id: 's8', from: 'Civic Center', to: 'Tech Hub', distanceKm: 2.1, avgAqi: 118, pm25Exposure: 46, corridorType: 'metro-corridor' },
];

export const ROUTE_WAYPOINTS: string[] = [
  'Home District',
  'Greenway Trail',
  'Ring Highway',
  'Metro Interchange',
  'University Campus',
  'Civic Center',
  'Tech Hub',
];

export const DIY_HACK_GUIDES: DiyHackGuide[] = [
  {
    id: 'cr-box',
    title: 'Corsi-Rosenthal Box Purifier',
    costEstimate: '₹3,200 – ₹4,500',
    efficiencyRating: 'Up to 85% PM2.5 capture',
    materials: ['4× MERV-13 pleated filters (20×20 in)', '20-inch box fan', 'Duct tape & cardboard base'],
    steps: [
      'Arrange four MERV-13 filters into a hollow cube with airflow arrows pointing inward.',
      'Tape every vertical seam tightly so unfiltered air cannot bypass the media.',
      'Seal cardboard onto the bottom and mount the box fan facing upward on top.',
    ],
  },
  {
    id: 'door-seal',
    title: 'Door & Window Draft Seal',
    costEstimate: '₹250 – ₹600',
    efficiencyRating: 'Cuts outdoor infiltration by ~40%',
    materials: ['EPDM foam weatherstripping', 'Silicone door sweep', 'Microfiber cloth'],
    steps: [
      'Clean window frames and door edges thoroughly so adhesive bonds cleanly.',
      'Apply foam weatherstripping along sash gaps and install a bottom door sweep.',
      'Test for drafts during windy evenings using a strip of tissue paper.',
    ],
  },
  {
    id: 'wet-mop',
    title: 'HEPA-Safe Wet Dusting Routine',
    costEstimate: '₹0 (Household items)',
    efficiencyRating: 'Prevents settled dust resuspension',
    materials: ['Damp microfiber mop', 'Warm water'],
    steps: [
      'Replace dry brooms with damp microfiber mopping to trap settled PM10.',
      'Wipe window sills and electronics twice weekly with a slightly damp cloth.',
      'Run exhaust fans only while cooking, then turn off to avoid pulling smog inside.',
    ],
  },
];

export const DEFAULT_PLEDGES: CommunityPledge[] = [
  {
    id: 'pledge-metro',
    title: 'Switch Two Weekly Trips to Rail or Bus',
    description: 'Replace two solo car or scooter commutes each week with public transit.',
    category: 'mobility',
    participantsCount: 1420,
    co2SavedKgPerWeek: 6.4,
    isJoined: false,
  },
  {
    id: 'pledge-idle',
    title: 'Zero Engine Idling at School & Signals',
    description: 'Turn off ignition whenever waiting longer than 30 seconds.',
    category: 'advocacy',
    participantsCount: 980,
    co2SavedKgPerWeek: 2.1,
    isJoined: true,
  },
  {
    id: 'pledge-burn',
    title: 'Report Open Leaf & Waste Burning',
    description: 'Log local open-burning incidents with municipal helplines for rapid response.',
    category: 'monitoring',
    participantsCount: 645,
    co2SavedKgPerWeek: 4.0,
    isJoined: false,
  },
];

export const DEFAULT_ADVISORIES: EmergencyAdvisory[] = [
  {
    id: 'adv-morning',
    severity: 'warning',
    title: 'Morning Inversion Window (06:00 – 10:00)',
    message: 'Cool surface air traps fine particulates near street level. Keep windows closed and delay brisk outdoor exercise until midday.',
    affectedZones: ['Central Civic Core', 'East Freight Corridor'],
    issuedAt: Date.now() - 3600_000,
  },
  {
    id: 'adv-school',
    severity: 'info',
    title: 'Midday Air Dispersion Opportunity',
    message: 'Solar warming between 12:00 and 16:00 improves vertical mixing—ideal for brief outdoor errands and quick cross-ventilation if AQI < 120.',
    affectedZones: ['Green Park Belt', 'Riverfront Promenade'],
    issuedAt: Date.now() - 1800_000,
  },
];
