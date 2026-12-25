/** Country to currency, for places where the local currency is not the default US dollar. */
const byCurrency: Record<string, string> = {
  ZAR: 'ZA',
  NGN: 'NG',
  GHS: 'GH',
  KES: 'KE',
  UGX: 'UG',
  TZS: 'TZ',
  RWF: 'RW',
  ETB: 'ET',
  EGP: 'EG',
  MAD: 'MA',
  BWP: 'BW',
  NAD: 'NA',
  SZL: 'SZ',
  LSL: 'LS',
  ZMW: 'ZM',
  MWK: 'MW',
  MZN: 'MZ',
  AOA: 'AO',
  CDF: 'CD',
  MUR: 'MU',
  TND: 'TN',
  DZD: 'DZ',
  XOF: 'BJ BF CI GW ML NE SN TG',
  XAF: 'CM CF TD CG GQ GA',
  GMD: 'GM',
  SLE: 'SL',
  GBP: 'GB GG IM JE',
  EUR: 'AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES MC AD SM VA ME XK',
  CHF: 'CH LI',
  SEK: 'SE',
  NOK: 'NO',
  DKK: 'DK',
  ISK: 'IS',
  PLN: 'PL',
  CZK: 'CZ',
  HUF: 'HU',
  RON: 'RO',
  UAH: 'UA',
  TRY: 'TR',
  CAD: 'CA',
  MXN: 'MX',
  BRL: 'BR',
  ARS: 'AR',
  CLP: 'CL',
  COP: 'CO',
  PEN: 'PE',
  JMD: 'JM',
  TTD: 'TT',
  BBD: 'BB',
  DOP: 'DO',
  AUD: 'AU',
  NZD: 'NZ',
  JPY: 'JP',
  KRW: 'KR',
  CNY: 'CN',
  HKD: 'HK',
  TWD: 'TW',
  SGD: 'SG',
  MYR: 'MY',
  THB: 'TH',
  IDR: 'ID',
  PHP: 'PH',
  VND: 'VN',
  INR: 'IN',
  PKR: 'PK',
  BDT: 'BD',
  LKR: 'LK',
  AED: 'AE',
  SAR: 'SA',
  QAR: 'QA',
  KWD: 'KW',
  BHD: 'BH',
  OMR: 'OM',
  ILS: 'IL',
  JOD: 'JO',
}

const currencyByCountry = new Map<string, string>()
for (const [currency, countries] of Object.entries(byCurrency))
  for (const country of countries.split(' ')) currencyByCountry.set(country, currency)

export const supportedCurrencies = ['USD', ...Object.keys(byCurrency).sort()]

export const currencyForCountry = (country: string | null | undefined) =>
  currencyByCountry.get((country ?? '').toUpperCase()) ?? 'USD'

/** Best guess in the browser when the host does not tell us the visitor's country. */
export function guessCountry(timeZone: string, languages: readonly string[]): string | null {
  const zones: Record<string, string> = {
    'Africa/Johannesburg': 'ZA',
    'Africa/Lagos': 'NG',
    'Africa/Accra': 'GH',
    'Africa/Nairobi': 'KE',
    'Africa/Kampala': 'UG',
    'Africa/Dar_es_Salaam': 'TZ',
    'Africa/Gaborone': 'BW',
    'Africa/Windhoek': 'NA',
    'Africa/Lusaka': 'ZM',
    'Africa/Maputo': 'MZ',
    'Africa/Cairo': 'EG',
    'Europe/London': 'GB',
  }
  if (zones[timeZone]) return zones[timeZone]
  for (const language of languages) {
    const region = /-([A-Z]{2})\b/.exec(language)?.[1]
    if (region) return region
  }
  return null
}

export function formatMoney(amount: number, currency: string) {
  // en-ZA would print R9,99 for rand; keep one predictable format for every visitor.
  const whole = amount >= 1000
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    ...(whole ? { maximumFractionDigits: 0, minimumFractionDigits: 0 } : {}),
  }).format(amount)
}

export function convert(usd: number, currency: string, rates: Record<string, number> | null) {
  if (currency === 'USD') return null
  const rate = rates?.[currency]
  return rate && Number.isFinite(rate) && rate > 0 ? usd * rate : null
}
