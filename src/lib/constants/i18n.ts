// ============================================================
// src/lib/constants/i18n.ts
// Bilingual UI dictionary (English & Hindi) for OpenAir Assistant
// ============================================================

import type { LanguageCode, SidebarSectionId } from '../../types';

export interface UiStrings {
  brandSubtitle: string;
  darkMode: string;
  lightMode: string;
  nav: Record<SidebarSectionId, { label: string; caption: string }>;
  airPulse: {
    heading: string;
    subtitle: string;
    refresh: string;
    updating: string;
    chooseCity: string;
    householdProfile: string;
    safeOutdoorCap: string;
    trajectory: string;
    trajectoryNote: string;
    outlookHeading: string;
    respiratorHeading: string;
    microZonesHeading: string;
    microZonesSub: string;
    simSpike: string;
    simBreeze: string;
  };
  daylight: {
    heading: string;
    subtitle: string;
    buildBtn: string;
    buildingBtn: string;
    recWindow: string;
    co2Offset: string;
  };
  routes: {
    heading: string;
    subtitle: string;
    origin: string;
    destination: string;
    corridor: string;
    comparison: string;
  };
  indoor: {
    heading: string;
    subtitle: string;
    area: string;
    ceiling: string;
    targetCadr: string;
    estIndoor: string;
    sealGaps: string;
    hepaActive: string;
  };
  civic: {
    heading: string;
    subtitle: string;
    activePledges: string;
    alertBtn: string;
    joinBtn: string;
    joinedBtn: string;
    advisories: string;
  };
  compare: {
    heading: string;
    subtitle: string;
    cityA: string;
    cityB: string;
    cleanerLabel: string;
  };
  guideBot: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
  };
}

export const UI_STRINGS: Record<LanguageCode, UiStrings> = {
  en: {
    brandSubtitle: 'Clean Air & Exposure Guide',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    nav: {
      'air-pulse': { label: 'Air Pulse', caption: 'City AQI & zone monitor' },
      'daylight-planner': { label: 'Daylight Planner', caption: 'Best outdoor windows' },
      'clean-routes': { label: 'Clean Route Finder', caption: 'Lowest-exposure paths' },
      'indoor-shield': { label: 'Indoor Air Shield', caption: 'CADR & home filtration' },
      'civic-hub': { label: 'Neighborhood Action', caption: 'Pledges & local alerts' },
      'city-compare': { label: 'City Benchmark', caption: 'Compare two cities' },
    },
    airPulse: {
      heading: 'Clean Air Guide',
      subtitle: 'Select your city and household profile for tailored outdoor readiness and hourly pollutant readings.',
      refresh: 'Refresh Reading',
      updating: 'Updating…',
      chooseCity: 'Choose your city',
      householdProfile: 'Household profile',
      safeOutdoorCap: 'Safe Outdoor Cap',
      trajectory: '24-Hour Trajectory',
      trajectoryNote: 'Hourly progression for outdoor timing decisions',
      outlookHeading: '3-Day Air Outlook',
      respiratorHeading: 'Respirator & Filter Guide',
      microZonesHeading: 'Neighborhood Micro-Zones',
      microZonesSub: 'Compare local corridors or test weather dispersion scenarios',
      simSpike: 'Simulate Smog Inversion',
      simBreeze: 'Simulate Wind Dispersion',
    },
    daylight: {
      heading: 'Daylight Planner',
      subtitle: 'Schedule outdoor errands and exercise during peak atmospheric dispersion windows.',
      buildBtn: 'Build Clean-Air Schedule',
      buildingBtn: 'Building Schedule…',
      recWindow: 'Recommended Outdoor Window',
      co2Offset: 'Estimated CO₂ Offset',
    },
    routes: {
      heading: 'Clean Route Finder',
      subtitle: 'Compute the lowest particulate-exposure corridor between neighborhoods and compare travel modes.',
      origin: 'Starting District',
      destination: 'Destination District',
      corridor: 'Lowest-Exposure Corridor',
      comparison: 'Travel Mode Exposure Comparison',
    },
    indoor: {
      heading: 'Indoor Air Shield',
      subtitle: 'Size your purifier Clean Air Delivery Rate (CADR) and model indoor PM2.5 reduction.',
      area: 'Floor Area (sq ft)',
      ceiling: 'Ceiling Height (ft)',
      targetCadr: 'Target CADR (4 ACH)',
      estIndoor: 'Est. Indoor PM2.5',
      sealGaps: 'Seal window & door gaps',
      hepaActive: 'HEPA / MERV-13 filtration active',
    },
    civic: {
      heading: 'Neighborhood Action',
      subtitle: 'Commit to local emission-reduction pledges and review neighborhood air advisories.',
      activePledges: 'Active Pledges',
      alertBtn: 'Generate Zone Alert',
      joinBtn: 'Join Pledge',
      joinedBtn: 'Joined',
      advisories: 'Local Advisories',
    },
    compare: {
      heading: 'City Benchmark',
      subtitle: 'Compare two Indian cities side-by-side using cached Open-Meteo readings.',
      cityA: 'Primary City',
      cityB: 'Comparison City',
      cleanerLabel: 'Cleaner Air Advantage',
    },
    guideBot: {
      buttonLabel: 'How to Use',
      title: 'OpenAir Guide Bot',
      subtitle: 'Pre-built help for navigating this workspace',
      placeholder: 'Ask how to use a section…',
      send: 'Ask',
    },
  },
  hi: {
    brandSubtitle: 'स्वच्छ वायु और सुरक्षा मार्गदर्शिका',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    nav: {
      'air-pulse': { label: 'एयर पल्स', caption: 'शहर AQI और ज़ोन मॉनिटर' },
      'daylight-planner': { label: 'डेलाइट प्लानर', caption: 'बेहतर बाहरी समय' },
      'clean-routes': { label: 'क्लीन रूट फाइंडर', caption: 'कम प्रदूषण वाले मार्ग' },
      'indoor-shield': { label: 'इनडोर एयर शील्ड', caption: 'CADR और घरेलू फ़िल्टर' },
      'civic-hub': { label: 'मोहल्ला पहल', caption: 'संकल्प और स्थानीय अलर्ट' },
      'city-compare': { label: 'शहर तुलना', caption: 'दो शहरों की तुलना' },
    },
    airPulse: {
      heading: 'स्वच्छ वायु मार्गदर्शिका',
      subtitle: 'अपने शहर और परिवार की प्रोफ़ाइल चुनें ताकि बाहरी समय और प्रदूषण स्तर की सटीक जानकारी मिले।',
      refresh: 'रीडिंग अपडेट करें',
      updating: 'अपडेट हो रहा है…',
      chooseCity: 'अपना शहर चुनें',
      householdProfile: 'परिवार की प्रोफ़ाइल',
      safeOutdoorCap: 'सुरक्षित बाहरी समय',
      trajectory: '24-घंटे का रुझान',
      trajectoryNote: 'बाहरी गतिविधियों के समय तय करने के लिए प्रति घंटा डेटा',
      outlookHeading: '3-दिवसीय वायु पूर्वानुमान',
      respiratorHeading: 'मास्क और फ़िल्टर गाइड',
      microZonesHeading: 'स्थानीय माइक्रो-ज़ोन',
      microZonesSub: 'स्थानीय क्षेत्रों की तुलना करें या मौसम प्रभाव देखें',
      simSpike: 'स्मॉग इन्वर्जन सिमुलेट करें',
      simBreeze: 'तेज़ हवा सिमुलेट करें',
    },
    daylight: {
      heading: 'डेलाइट प्लानर',
      subtitle: 'वायु फैलाव के सबसे अच्छे घंटों में बाहरी काम और व्यायाम की योजना बनाएं।',
      buildBtn: 'स्वच्छ-वायु शेड्यूल बनाएं',
      buildingBtn: 'तैयार हो रहा है…',
      recWindow: 'अनुशंसित बाहरी समय',
      co2Offset: 'अनुमानित CO₂ बचत',
    },
    routes: {
      heading: 'क्लीन रूट फाइंडर',
      subtitle: 'दो क्षेत्रों के बीच सबसे कम प्रदूषण वाला मार्ग और यात्रा विकल्प देखें।',
      origin: 'प्रारंभिक क्षेत्र',
      destination: 'गंतव्य क्षेत्र',
      corridor: 'सबसे कम प्रदूषण वाला मार्ग',
      comparison: 'यात्रा माध्यमों की तुलना',
    },
    indoor: {
      heading: 'इनडोर एयर शील्ड',
      subtitle: 'अपने कमरे के लिए सही CADR क्षमता और घरेलू PM2.5 कमी की गणना करें।',
      area: 'कमरे का क्षेत्रफल (sq ft)',
      ceiling: 'छत की ऊँचाई (ft)',
      targetCadr: 'लक्ष्य CADR (4 ACH)',
      estIndoor: 'अनुमानित इनडोर PM2.5',
      sealGaps: 'खिड़की और दरवाज़ों की दरारें बंद रखें',
      hepaActive: 'HEPA / MERV-13 फ़िल्टर चालू है',
    },
    civic: {
      heading: 'मोहल्ला पहल',
      subtitle: 'स्थानीय स्वच्छ-वायु संकल्पों से जुड़ें और क्षेत्रीय अलर्ट देखें।',
      activePledges: 'सक्रिय संकल्प',
      alertBtn: 'ज़ोन अलर्ट बनाएं',
      joinBtn: 'संकल्प लें',
      joinedBtn: 'शामिल',
      advisories: 'स्थानीय सूचनाएं',
    },
    compare: {
      heading: 'शहर तुलना',
      subtitle: 'दो भारतीय शहरों की वायु गुणवत्ता और PM2.5 की सीधी तुलना करें।',
      cityA: 'पहला शहर',
      cityB: 'दूसरा शहर',
      cleanerLabel: 'बेहतर वायु अंतर',
    },
    guideBot: {
      buttonLabel: 'उपयोग गाइड',
      title: 'OpenAir गाइड बॉट',
      subtitle: 'इस ऐप को उपयोग करने की त्वरित सहायता',
      placeholder: 'किसी सेक्शन के बारे में पूछें…',
      send: 'पूछें',
    },
  },
};
