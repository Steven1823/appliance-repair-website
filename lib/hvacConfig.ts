/**
 * EDIT THIS FILE to control the claims, contacts and assumptions on the HVAC page
 * (/services/hvac-installation). Only publish claims that are true for Applicare.
 */

export type Project = {
  title: string
  location: string
  size: string // e.g. "3 x 18,000 BTU cassette units"
  note?: string
  image?: string // e.g. "/projects/hvac-nairobi-office.jpg" (file goes in /public)
}

export const HVAC = {
  phone: '0704118177',
  phoneDisplay: '0704 118 177',
  phone2: '0716029811',
  phone2Display: '0716 029 811',
  whatsapp: '254704118177',
  siteUrl: 'https://applicare.co.ke',
  areas: ['Nairobi', 'Nakuru', 'Eldoret'],

  /**
   * Your licence number for refrigeration and air-conditioning (RAC) work. Kenya's controlled
   * substances regulations (NEMA) provide for licensing of RAC technicians and companies.
   * Confirm with NEMA what applies to you. The badge only shows when this is filled in.
   * NEVER fill it in unless you hold a valid licence.
   */
  nemaLicence: '',

  tariffPerKwh: 25, // KSh per unit, used for the running-cost estimate

  /** List only brands you can really supply and install. The section hides while empty. */
  brands: [] as string[],

  /** Warranty rows. Rows with an empty value are hidden. Add YOUR installation warranty. */
  warranties: [
    { item: 'Air conditioner units', value: 'Manufacturer warranty' },
    { item: 'Installation workmanship', value: '' },
  ],

  /** Add real installations here. The section hides itself while empty. */
  projects: [] as Project[],
}

export const waLink = (text: string): string =>
  `https://wa.me/${HVAC.whatsapp}?text=${encodeURIComponent(text)}`

export const formatKsh = (n: number): string =>
  'KSh ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
