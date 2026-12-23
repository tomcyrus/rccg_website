/**
 * Centralized church identity, contact, location, and worship schedule configuration.
 * Update this single file if the temporary worship location, phone, email, or service times change.
 */
export const CHURCH_CONFIG = {
  siteUrl: 'https://www.rccgkfa.org',
  preferredDomain: 'www.rccgkfa.org',
  name: 'RCCG Kingdom First Assembly',
  shortName: 'Kingdom First Assembly',
  tagline: "Putting God's Kingdom First. Becoming Like Christ Everywhere.",
  description:
    "RCCG Kingdom First Assembly is a Christ-centered, Kingdom-minded church family in Roselle, New Jersey. Putting God's Kingdom First. Becoming Like Christ Everywhere.",
  parentOrganization: {
    name: 'The Redeemed Christian Church of God (RCCG)',
    url: 'https://www.rccg.org',
  },
  phone: {
    display: '(862) 205-5958',
    plain: '862-205-5958',
    e164: '+18622055958',
    href: 'tel:+18622055958',
  },
  email: {
    address: 'rccgkfa@gmail.com',
    href: 'mailto:rccgkfa@gmail.com',
  },
  social: {
    youtubeUrl: 'https://www.youtube.com/@RCCGKFA',
    youtubeHandle: '@RCCGKFA',
  },
  location: {
    venueName: 'Sphinx Banquet Center',
    label: 'Temporary Worship Location',
    streetAddress: '121 E 2nd Ave',
    city: 'Roselle',
    state: 'NJ',
    postalCode: '07203',
    country: 'US',
    cityState: 'Roselle, NJ',
    cityStateFull: 'Roselle, New Jersey',
    cityStateZip: 'Roselle, NJ 07203',
    fullAddress: '121 E 2nd Ave, Roselle, NJ 07203',
    fullLabel: 'Sphinx Banquet Center, 121 E 2nd Ave, Roselle, NJ 07203',
    geo: {
      latitude: 40.655,
      longitude: -74.261,
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sphinx+Banquet+Center+121+E+2nd+Ave+Roselle+NJ+07203',
  },
  services: {
    sunday: {
      name: 'Sunday Worship Service',
      dayOfWeek: 'Sunday',
      displayTime: '9:00 AM – 11:30 AM',
      opens: '09:00',
      closes: '11:30',
      startHour: 9,
      startMinute: 0,
      endHour: 11,
      endMinute: 30,
      description: 'Sunday Worship Celebration & Word Encounter',
    },
    wednesday: {
      name: 'Wednesday Bible Study',
      dayOfWeek: 'Wednesday',
      displayTime: '7:00 PM – 8:30 PM',
      opens: '19:00',
      closes: '20:30',
      startHour: 19,
      startMinute: 0,
      endHour: 20,
      endMinute: 30,
      description: 'Midweek Digging Deep & Bible Study',
    },
  },
} as const;
