export const COUNTRIES = {
  USA: { name: 'United States', flag: '🇺🇸', lat: 39.8283, lng: -98.5795, capital: [38.9072, -77.0369], livingCost: 22000, visa: '12-month OPT (STEM up to 36 months)' },
  GBR: { name: 'United Kingdom', flag: '🇬🇧', lat: 55.3781, lng: -3.436, capital: [51.5074, -0.1278], livingCost: 18000, visa: '2-year Graduate Route (3 years for PhD)' },
  DEU: { name: 'Germany', flag: '🇩🇪', lat: 51.1657, lng: 10.4515, capital: [52.52, 13.405], livingCost: 12000, visa: '18-month post-study job seeker visa' },
  CAN: { name: 'Canada', flag: '🇨🇦', lat: 56.1304, lng: -106.3468, capital: [45.4215, -75.6972], livingCost: 16000, visa: 'Up to 3-year PGWP' },
  AUS: { name: 'Australia', flag: '🇦🇺', lat: -25.2744, lng: 133.7751, capital: [-35.2809, 149.13], livingCost: 19000, visa: '2-4 year Temporary Graduate visa' },
  JPN: { name: 'Japan', flag: '🇯🇵', lat: 36.2048, lng: 138.2529, capital: [35.6762, 139.6503], livingCost: 13000, visa: 'Job-seeking visa up to 2 years' },
  KOR: { name: 'South Korea', flag: '🇰🇷', lat: 35.9078, lng: 127.7669, capital: [37.5665, 126.978], livingCost: 11000, visa: 'D-10 job-seeking visa (extendable)' },
  TUR: { name: 'Turkey', flag: '🇹🇷', lat: 38.9637, lng: 35.2433, capital: [39.9334, 32.8597], livingCost: 7000, visa: '1-year short-term residence for job search' },
  NLD: { name: 'Netherlands', flag: '🇳🇱', lat: 52.1326, lng: 5.2913, capital: [52.3676, 4.9041], livingCost: 15000, visa: '1-year Orientation Year permit' },
  SWE: { name: 'Sweden', flag: '🇸🇪', lat: 60.1282, lng: 18.6435, capital: [59.3293, 18.0686], livingCost: 14000, visa: '12-month post-study residence permit' },
  CHE: { name: 'Switzerland', flag: '🇨🇭', lat: 46.8182, lng: 8.2275, capital: [46.948, 7.4474], livingCost: 24000, visa: '6-month job seeker permit after graduation' },
  SGP: { name: 'Singapore', flag: '🇸🇬', lat: 1.3521, lng: 103.8198, capital: [1.3521, 103.8198], livingCost: 16000, visa: 'Long-Term Visit Pass/job search options' },
  ITA: { name: 'Italy', flag: '🇮🇹', lat: 41.8719, lng: 12.5674, capital: [41.9028, 12.4964], livingCost: 11000, visa: '12-month post-study job search permit' },
  MYS: { name: 'Malaysia', flag: '🇲🇾', lat: 4.2105, lng: 101.9758, capital: [3.139, 101.6869], livingCost: 6500, visa: 'Graduate Pass / employment pass pathways' },
  HUN: { name: 'Hungary', flag: '🇭🇺', lat: 47.1625, lng: 19.5033, capital: [47.4979, 19.0402], livingCost: 8000, visa: '9-month post-study residence permit' },
  FRA: { name: 'France', flag: '🇫🇷', lat: 46.2276, lng: 2.2137, capital: [48.8566, 2.3522], livingCost: 14000, visa: '12-month APS post-study permit' },
};

export const COUNTRY_ALIASES = {
  US: 'USA', 'UNITED STATES': 'USA', 'UNITED STATES OF AMERICA': 'USA',
  UK: 'GBR', 'UNITED KINGDOM': 'GBR', ENGLAND: 'GBR',
  GERMANY: 'DEU', CANADA: 'CAN', AUSTRALIA: 'AUS', JAPAN: 'JPN',
  'SOUTH KOREA': 'KOR', KOREA: 'KOR', TURKEY: 'TUR', TURKIYE: 'TUR', 'TÜRKIYE': 'TUR',
  NETHERLANDS: 'NLD', SWEDEN: 'SWE', SWITZERLAND: 'CHE', SINGAPORE: 'SGP',
  ITALY: 'ITA', MALAYSIA: 'MYS', HUNGARY: 'HUN', FRANCE: 'FRA',
};
