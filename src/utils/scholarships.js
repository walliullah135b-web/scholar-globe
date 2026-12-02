import { COUNTRIES, COUNTRY_ALIASES } from '../data/countries';

export const DEGREE_OPTIONS = ['All', "Bachelor's", "Master's", 'PhD', 'Exchange'];
export const FUNDING_OPTIONS = ['All', 'Fully Funded', 'Full Tuition Only', 'Partial Funding'];
export const DEADLINE_OPTIONS = ['All', 'Open Now', 'Closing Soon', 'Upcoming'];
export const FIELD_OPTIONS = ['All', 'STEM & CS', 'Business & Economics', 'Arts & Humanities', 'Social Sciences', 'All Fields'];
export const SORT_OPTIONS = ['Best Match', 'Closest Deadline', 'Highest Stipend Surplus', 'Alphabetical'];

export const defaultFilters = {
  q: '',
  degree: 'All',
  funding: 'All',
  ieltsWaiver: false,
  noFee: false,
  eligibleOnly: false,
  deadline: 'All',
  field: 'All',
  sort: 'Best Match',
  country: '',
  mode: 'Scholarship Count',
};

export const defaultProfile = {
  homeCountry: '',
  degree: '',
  gpa: '',
  english: 'None',
  budget: '',
};

export function normalizeCountryCode(input) {
  if (!input) return '';
  const raw = String(input).trim();
  if (!raw) return '';
  const upper = raw.toUpperCase();
  if (COUNTRIES[upper]) return upper;
  if (COUNTRY_ALIASES[upper]) return COUNTRY_ALIASES[upper];
  const byName = Object.entries(COUNTRIES).find(([, c]) => c.name.toUpperCase() === upper);
  return byName ? byName[0] : '';
}

export function daysUntil(dateStr) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const d = new Date(dateStr + 'T00:00:00');
  return Math.ceil((d - today) / 86400000);
}

export function deadlineStatus(dateStr, openDate) {
  const d = daysUntil(dateStr);
  const openIn = openDate ? daysUntil(openDate) : -999;
  if (openIn > 0) return 'Upcoming';
  if (d < 0) return 'Closed';
  if (d <= 30) return 'Closing Soon';
  return 'Open Now';
}

export function deadlineLabel(dateStr, openDate) {
  const status = deadlineStatus(dateStr, openDate);
  if (status === 'Upcoming') return `Opens ${formatDate(openDate)}`;
  const d = daysUntil(dateStr);
  if (d < 0) return 'Closed';
  if (d === 0) return 'Due today';
  return `${d} day${d === 1 ? '' : 's'} left`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatCurrency(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '—';
  return `$${Math.round(Number(n)).toLocaleString()}`;
}

export function getCountry(code) {
  return COUNTRIES[code] || { name: code, flag: '🌍', lat: 0, lng: 0, capital: [0, 0], livingCost: 12000, visa: 'Check official visa guidance' };
}

export function parseGpa(profile) {
  const raw = String(profile.gpa || '').trim();
  if (!raw) return null;
  const v = Number(raw);
  if (Number.isNaN(v)) return null;
  // Heuristic: <=4 treated as 4.0 scale, <=5 as 5.0, >5 as percentage
  if (v <= 4) return (v / 4) * 100;
  if (v <= 5) return (v / 5) * 100;
  return Math.min(v, 100);
}

export function isEligible(s, profile) {
  const reasons = [];
  const gpa = parseGpa(profile);
  if (profile.degree && profile.degree !== 'All' && !s.degreeLevels.includes(profile.degree) && !(profile.degree === "Bachelor's" && s.degreeLevels.includes("Bachelor's"))) {
    // Allow Exchange only if explicitly chosen? degree options include Exchange but many scholarships don't; strict.
  }
  if (profile.degree && !s.degreeLevels.includes(profile.degree)) reasons.push('Degree mismatch');
  if (gpa !== null && gpa < s.gpaMin) reasons.push('Below GPA requirement');
  if (profile.english === 'IELTS / TOEFL Taken') {
    // ok
  } else if (profile.english === 'English Proficiency Letter / Waiver Needed' && !s.ieltsWaiver) {
    reasons.push('IELTS/TOEFL likely required');
  }
  if (profile.homeCountry && s.nationalityBlocked?.includes(profile.homeCountry)) reasons.push('Ineligible nationality');
  const budget = profile.budget === '' ? null : Number(profile.budget);
  if (budget !== null && !Number.isNaN(budget)) {
    const net = netCost(s);
    if (net > budget) reasons.push('Above budget');
  }
  return { eligible: reasons.length === 0, reasons };
}

export function matchScore(s, profile) {
  let score = 55;
  let total = 55;
  const gpa = parseGpa(profile);
  if (profile.degree) {
    total += 20;
    if (s.degreeLevels.includes(profile.degree)) score += 20;
  }
  if (gpa !== null) {
    total += 15;
    score += gpa >= s.gpaMin ? 15 : Math.max(0, 15 - (s.gpaMin - gpa) * 0.6);
  }
  if (profile.english && profile.english !== 'None') {
    total += 10;
    if (profile.english === 'IELTS / TOEFL Taken' || s.ieltsWaiver) score += 10;
  }
  if (profile.homeCountry) {
    total += 10;
    if (!s.nationalityBlocked?.includes(profile.homeCountry)) score += 10;
  }
  const budget = profile.budget === '' ? null : Number(profile.budget);
  if (budget !== null && !Number.isNaN(budget)) {
    total += 10;
    const net = netCost(s);
    score += net <= budget ? 10 : Math.max(0, 10 - ((net - budget) / Math.max(budget, 1)) * 10);
  }
  return Math.max(0, Math.min(99, Math.round((score / total) * 100)));
}

export function netCost(s) {
  const country = getCountry(s.country);
  const value = Number(s.fundingValue || 0);
  return Math.max(0, country.livingCost - value);
}

export function surplus(s) {
  const country = getCountry(s.country);
  return Number(s.fundingValue || 0) - country.livingCost;
}

export function scholarshipMatchesQuery(s, q) {
  const query = q.trim().toLowerCase();
  if (!query) return true;
  const country = getCountry(s.country);
  const hay = [s.title, s.provider, country.name, s.country, ...s.fields, ...s.degreeLevels, s.funding, ...(s.perks || []), ...(s.docs || [])].join(' ').toLowerCase();
  return hay.includes(query);
}

export function applyNaturalLanguage(query, filters) {
  const q = query.toLowerCase();
  const next = { ...filters };
  if (/fully funded|full ride/.test(q)) next.funding = 'Fully Funded';
  if (/full tuition/.test(q)) next.funding = 'Full Tuition Only';
  if (/partial/.test(q)) next.funding = 'Partial Funding';
  if (/bachelor/.test(q)) next.degree = "Bachelor's";
  if (/master/.test(q)) next.degree = "Master's";
  if (/phd|doctor/.test(q)) next.degree = 'PhD';
  if (/exchange/.test(q)) next.degree = 'Exchange';
  if (/no ielts|ielts waiver|ielts optional|without ielts/.test(q)) next.ieltsWaiver = true;
  if (/no application fee|no app fee/.test(q)) next.noFee = true;
  if (/closing soon|deadline soon/.test(q)) next.deadline = 'Closing Soon';
  if (/open now/.test(q)) next.deadline = 'Open Now';
  if (/stem|computer|engineering/.test(q)) next.field = 'STEM & CS';
  if (/business|economics|mba/.test(q)) next.field = 'Business & Economics';
  if (/arts|humanities/.test(q)) next.field = 'Arts & Humanities';
  if (/social science/.test(q)) next.field = 'Social Sciences';
  for (const [code, c] of Object.entries(COUNTRIES)) {
    if (q.includes(c.name.toLowerCase())) next.country = code;
  }
  return next;
}

export function filterScholarships(all, filters, profile) {
  const q = filters.q.trim().toLowerCase();
  return all.filter((s) => {
    if (filters.country && s.country !== filters.country) return false;
    if (filters.degree !== 'All' && !s.degreeLevels.includes(filters.degree)) return false;
    if (filters.funding !== 'All' && s.funding !== filters.funding) return false;
    if (filters.ieltsWaiver && !s.ieltsWaiver) return false;
    if (filters.noFee && s.appFee) return false;
    if (filters.deadline !== 'All' && deadlineStatus(s.deadline, s.openDate) !== filters.deadline) return false;
    if (filters.field !== 'All' && !(s.fields.includes(filters.field) || s.fields.includes('All Fields'))) return false;
    if (filters.eligibleOnly) {
      const e = isEligible(s, profile);
      if (!e.eligible) return false;
    }
    if (q && !scholarshipMatchesQuery(s, q)) return false;
    return true;
  });
}

export function sortScholarships(items, sort, profile) {
  const arr = [...items];
  if (sort === 'Closest Deadline') {
    arr.sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));
  } else if (sort === 'Highest Stipend Surplus') {
    arr.sort((a, b) => surplus(b) - surplus(a));
  } else if (sort === 'Alphabetical') {
    arr.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    arr.sort((a, b) => {
      const ms = matchScore(b, profile) - matchScore(a, profile);
      if (ms !== 0) return ms;
      return daysUntil(a.deadline) - daysUntil(b.deadline);
    });
  }
  return arr;
}

export function countryStats(all, filters, profile) {
  const filtered = filterScholarships(all, { ...filters, country: '' }, profile);
  const stats = {};
  for (const code of Object.keys(COUNTRIES)) {
    const list = filtered.filter((s) => s.country === code);
    const avgSurplus = list.length ? list.reduce((a, s) => a + surplus(s), 0) / list.length : -99999;
    const closingSoon = list.some((s) => deadlineStatus(s.deadline, s.openDate) === 'Closing Soon');
    stats[code] = { count: list.length, avgSurplus, closingSoon, scholarships: list };
  }
  return stats;
}

export function exportICS(s) {
  const dt = s.deadline.replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const uid = `${s.id}-${stamp}@scholar-globe`;
  const country = getCountry(s.country);
  const desc = `${s.provider} - ${s.funding}\\n${s.url}\\nCountry: ${country.name}`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Scholar Globe//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${dt}`,
    `DTEND;VALUE=DATE:${dt}`,
    `SUMMARY:${escapeICS(s.title + ' Deadline')}`,
    `DESCRIPTION:${escapeICS(desc)}`,
    `URL:${s.url}`,
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${s.id}-deadline.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function escapeICS(str = '') {
  return String(str).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}
