export const RASHIS = [
  { id: 0, name: 'Mesha (Aries)', short: 'Mesha', element: 'Fire', lord: 'Mars' },
  { id: 1, name: 'Vrishabha (Taurus)', short: 'Vrishabha', element: 'Earth', lord: 'Venus' },
  { id: 2, name: 'Mithuna (Gemini)', short: 'Mithuna', element: 'Air', lord: 'Mercury' },
  { id: 3, name: 'Karka (Cancer)', short: 'Karka', element: 'Water', lord: 'Moon' },
  { id: 4, name: 'Simha (Leo)', short: 'Simha', element: 'Fire', lord: 'Sun' },
  { id: 5, name: 'Kanya (Virgo)', short: 'Kanya', element: 'Earth', lord: 'Mercury' },
  { id: 6, name: 'Tula (Libra)', short: 'Tula', element: 'Air', lord: 'Venus' },
  { id: 7, name: 'Vrishchika (Scorpio)', short: 'Vrishchika', element: 'Water', lord: 'Mars' },
  { id: 8, name: 'Dhanu (Sagittarius)', short: 'Dhanu', element: 'Fire', lord: 'Jupiter' },
  { id: 9, name: 'Makara (Capricorn)', short: 'Makara', element: 'Earth', lord: 'Saturn' },
  { id: 10, name: 'Kumbha (Aquarius)', short: 'Kumbha', element: 'Air', lord: 'Saturn' },
  { id: 11, name: 'Meena (Pisces)', short: 'Meena', element: 'Water', lord: 'Jupiter' },
];

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

export const DASHA_LORDS = [
  'Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury',
];

const YOGAS = [
  'Vishkumbha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda',
  'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva',
  'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
  'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla',
  'Brahma', 'Indra', 'Vaidhriti',
];

const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi',
];

const KARANA_CYCLE = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti (Bhadra)'];

const CITY_COORDS: Record<string, { lat: number; lon: number }> = {
  delhi: { lat: 28.6139, lon: 77.209 },
  mumbai: { lat: 19.076, lon: 72.8777 },
  bengaluru: { lat: 12.9716, lon: 77.5946 },
  bangalore: { lat: 12.9716, lon: 77.5946 },
  jaipur: { lat: 26.9124, lon: 75.7873 },
  jodhpur: { lat: 26.2389, lon: 73.0243 },
  kolkata: { lat: 22.5726, lon: 88.3639 },
  chennai: { lat: 13.0827, lon: 80.2707 },
  hyderabad: { lat: 17.385, lon: 78.4867 },
  pune: { lat: 18.5204, lon: 73.8567 },
  ahmedabad: { lat: 23.0225, lon: 72.5714 },
  lucknow: { lat: 26.8467, lon: 80.9462 },
  varanasi: { lat: 25.3176, lon: 82.9739 },
  chandigarh: { lat: 30.7333, lon: 76.7794 },
  noida: { lat: 28.5355, lon: 77.391 },
  gurugram: { lat: 28.4595, lon: 77.0266 },
  gurgaon: { lat: 28.4595, lon: 77.0266 },
};

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function resolveCityCoords(place: string): { lat: number; lon: number } {
  const lower = place.toLowerCase();
  for (const [key, coords] of Object.entries(CITY_COORDS)) {
    if (lower.includes(key)) return coords;
  }
  return CITY_COORDS.delhi; // Default IST reference (New Delhi)
}

export function toJulianDay(year: number, month: number, day: number, utHours: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + utHours / 24 + B - 1524.5;
}

/**
 * Lahiri (Chitrapaksha) Ayanamsa in degrees.
 * Standard Indian Ephemeris value: 23° 51' 17" at J2000.0 + precession.
 */
export function getLahiriAyanamsa(T: number): number {
  return 23.854722 + 1.396971 * T - 0.000308 * T * T;
}

export function formatDeg(deg: number): string {
  const inSign = norm360(deg) % 30;
  const d = Math.floor(inSign);
  const m = Math.floor((inSign - d) * 60);
  return `${d}°${String(m).padStart(2, '0')}'`;
}

export function computeLahiriPositions(
  year: number,
  month: number,
  day: number,
  istHour: number,
  istMinute: number,
  place = 'New Delhi'
) {
  const { lat, lon } = resolveCityCoords(place);
  const utHours = istHour + istMinute / 60 - 5.5;
  const jd = toJulianDay(year, month, day, utHours);
  const T = (jd - 2451545.0) / 36525.0;
  const ayanamsa = getLahiriAyanamsa(T);

  // Sun (Surya)
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const Msun = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const sunEq =
    (1.914602 - 0.004817 * T) * Math.sin(Msun * DEG2RAD) +
    0.019993 * Math.sin(2 * Msun * DEG2RAD) +
    0.000289 * Math.sin(3 * Msun * DEG2RAD);
  const tropSun = norm360(L0 + sunEq);
  const sidSun = norm360(tropSun - ayanamsa);

  // Moon (Chandra) - Meeus truncated series
  const Lm = norm360(218.3164477 + 481267.88123421 * T);
  const D = norm360(297.8501921 + 445267.1114034 * T);
  const Mm = norm360(134.9633964 + 477198.8675055 * T);
  const F = norm360(93.272095 + 483202.0175233 * T);
  const moonCorr =
    6.288774 * Math.sin(Mm * DEG2RAD) +
    1.274027 * Math.sin((2 * D - Mm) * DEG2RAD) +
    0.658314 * Math.sin(2 * D * DEG2RAD) +
    0.213618 * Math.sin(2 * Mm * DEG2RAD) -
    0.185116 * Math.sin(Msun * DEG2RAD) -
    0.114332 * Math.sin(2 * F * DEG2RAD);
  const tropMoon = norm360(Lm + moonCorr);
  const sidMoon = norm360(tropMoon - ayanamsa);

  // Rahu & Ketu (Mean Lunar Node)
  const tropRahu = norm360(125.04452 - 1934.136261 * T);
  const sidRahu = norm360(tropRahu - ayanamsa);
  const sidKetu = norm360(sidRahu + 180);

  // Heliocentric -> Geocentric approximate longitudes for Mars, Jupiter, Saturn, Mercury, Venus
  const geocentricPlanet = (L_p: number, e_p: number, peri_p: number, a_p: number) => {
    const M_p = norm360(L_p - peri_p);
    const l_p = L_p + (2 * e_p * RAD2DEG) * Math.sin(M_p * DEG2RAD);
    const r_p = a_p * (1 - e_p * Math.cos(M_p * DEG2RAD));
    const l_e = norm360(tropSun + 180);
    const r_e = 1.0 - 0.0167 * Math.cos(Msun * DEG2RAD);
    const x = r_p * Math.cos(l_p * DEG2RAD) - r_e * Math.cos(l_e * DEG2RAD);
    const y = r_p * Math.sin(l_p * DEG2RAD) - r_e * Math.sin(l_e * DEG2RAD);
    return norm360(Math.atan2(y, x) * RAD2DEG - ayanamsa);
  };

  const sidMercury = geocentricPlanet(norm360(252.2509 + 149472.6746 * T), 0.20563, 77.4561, 0.3871);
  const sidVenus = geocentricPlanet(norm360(181.9798 + 58517.8157 * T), 0.00677, 131.5637, 0.7233);
  const sidMars = geocentricPlanet(norm360(355.433 + 19140.2993 * T), 0.0934, 336.0602, 1.5237);
  const sidJupiter = geocentricPlanet(norm360(34.3515 + 3034.9057 * T), 0.04849, 14.3312, 5.2026);
  const sidSaturn = geocentricPlanet(norm360(50.0774 + 1222.1138 * T), 0.05551, 93.0572, 9.5549);

  // Lagna (Sidereal Ascendant)
  const gmst = norm360(
    280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T
  );
  const lstRad = norm360(gmst + lon) * DEG2RAD;
  const epsRad = (23.439291 - 0.0130042 * T) * DEG2RAD;
  const latRad = lat * DEG2RAD;

  const yAsc = Math.cos(lstRad);
  const xAsc = -(Math.sin(lstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad));
  const tropAsc = norm360(Math.atan2(yAsc, xAsc) * RAD2DEG);
  const sidAsc = norm360(tropAsc - ayanamsa);

  const nakIdx = Math.floor(sidMoon / (360 / 27)) % 27;
  const pada = (Math.floor((sidMoon % (360 / 27)) / (360 / 108)) % 4) + 1;

  return {
    ayanamsa,
    lagnaDeg: sidAsc,
    sunDeg: sidSun,
    moonDeg: sidMoon,
    marsDeg: sidMars,
    mercuryDeg: sidMercury,
    jupiterDeg: sidJupiter,
    venusDeg: sidVenus,
    saturnDeg: sidSaturn,
    rahuDeg: sidRahu,
    ketuDeg: sidKetu,
    lagnaRashi: RASHIS[Math.floor(sidAsc / 30)],
    sunRashi: RASHIS[Math.floor(sidSun / 30)],
    moonRashi: RASHIS[Math.floor(sidMoon / 30)],
    nakshatra: NAKSHATRAS[nakIdx],
    pada,
    dashaLord: DASHA_LORDS[nakIdx % 9],
  };
}

export function computeLahiriPanchang(date: Date) {
  const ist = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const year = ist.getFullYear();
  const month = ist.getMonth() + 1;
  const day = ist.getDate();
  const pos = computeLahiriPositions(year, month, day, 6, 0, 'New Delhi');

  const diff = norm360(pos.moonDeg - pos.sunDeg);
  const tithiNum = Math.floor(diff / 12) + 1; // 1..30
  const paksha = tithiNum <= 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const tithiInPaksha = tithiNum <= 15 ? tithiNum : tithiNum - 15;
  const tithiName =
    tithiInPaksha === 15
      ? tithiNum === 15
        ? 'Purnima'
        : 'Amavasya'
      : TITHI_NAMES[tithiInPaksha - 1];

  const yogaIdx = Math.floor(norm360(pos.sunDeg + pos.moonDeg) / (360 / 27)) % 27;
  const karanaIdx = Math.floor(diff / 6); // 0..59
  const karana =
    karanaIdx === 0
      ? 'Kimstughna'
      : karanaIdx >= 57
        ? ['Shakuni', 'Chatushpada', 'Nagava'][karanaIdx - 57]
        : KARANA_CYCLE[(karanaIdx - 1) % 7];

  return {
    dayOfWeek: ist.getDay(),
    paksha,
    tithiName,
    nakshatra: pos.nakshatra,
    pada: pos.pada,
    yoga: YOGAS[yogaIdx],
    karana,
    ayanamsaStr: `${Math.floor(pos.ayanamsa)}°${String(Math.floor((pos.ayanamsa % 1) * 60)).padStart(2, '0')}'`,
    sunRashi: pos.sunRashi.short,
    moonRashi: pos.moonRashi.short,
  };
}
