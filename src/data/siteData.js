import heroBanner from '../assets/images/hero-banner.jpg';
import founderSandeep from '../assets/images/founder-sandeep.jpg';
import qualityInterior from '../assets/images/quality-interior.jpg';

import missionpally1 from '../assets/images/missionpally-1.jpg';
import missionpally2 from '../assets/images/missionpally-2.jpg';
import sunview1 from '../assets/images/sunview-1.jpg';
import sunview2 from '../assets/images/sunview-2.jpg';
import pramila1 from '../assets/images/pramila-1.jpg';
import pramila2 from '../assets/images/pramila-2.jpg';
import sandhyaMahesh from '../assets/images/sandhya-mahesh.jpg';
import upcomingKhirishtala from '../assets/images/upcoming-khirishtala.jpg';

export const COMPANY_INFO = {
  name: 'Urmila Constructions',
  shortName: 'UC',
  tagline: 'Believe in Quality & Consistency',
  founderName: 'Sandeep Kanu',
  founderRole: 'Founder',
  phoneDisplay: '+91 87770 66045',
  phoneRaw: '8777066045',
  phoneHref: 'tel:+918777066045',
  addressLine1: 'Sonarpur, H.C. Sarani',
  addressLine2: 'South 24 Parganas, Kolkata - 700 150',
  fullAddress: 'Sonarpur, H.C. Sarani, South 24 Parganas, Kolkata - 700 150',
  officeHours: 'Mon – Sun: 9:30 AM to 7:00 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sonarpur+H.C.+Sarani+Kolkata+700150',
};

export function getWhatsAppUrl(message) {
  const defaultMsg =
    'Hello Urmila Constructions, I would like to enquire about your residential projects in Sonarpur, Kolkata.';
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/91${COMPANY_INFO.phoneRaw}?text=${encoded}`;
}

export const PROJECT_STATUSES = ['All', 'Ongoing', 'Completed', 'Upcoming'];

export const PROJECTS = [
  {
    id: 'missionpally-ongoing',
    name: 'Missionpally Project',
    category: 'Ongoing',
    statusLabel: 'Under Construction',
    ribbonText: 'Opp. Sarada Vidyapith School',
    location: 'Missionpally, Opp. Sarada Vidyapith School, Sonarpur, Kolkata - 700 150',
    price: 'Enquire for Flat Availability & Pricing',
    configurations: 'G + 4 Residential Building',
    elevation: 'G + 4 RCC Structure',
    stage: 'RCC & Brickwork In Progress',
    image: missionpally1,
    gallery: [missionpally1, missionpally2],
    summary:
      'Active ongoing residential construction project at Missionpally, situated directly opposite Sarada Vidyapith School in Sonarpur. Built with solid RCC framing, brickwork masonry, and a covered ground-floor stilt area.',
    specifications: [
      'G + 4 multi-storied RCC framed residential structure',
      'Brick masonry walls and structural column-beam reinforcement',
      'Covered ground-level stilt floor layout',
      'Prime location opposite Sarada Vidyapith School, Missionpally',
    ],
    amenities: [
      'Opposite Sarada Vidyapith School',
      'Ground Stilt Layout',
      'Missionpally Residential Zone',
      'Direct Builder Enquiry',
    ],
  },
  {
    id: 'sunview-apartment',
    name: 'Sunview Apartment',
    category: 'Completed',
    statusLabel: 'Completed • Delivered',
    ribbonText: '385, R.K. Pally • Delivered',
    location: '385, R.K. Pally, Sonarpur, Kolkata - 700 150',
    price: 'Completed Residential Project',
    configurations: 'G + 4 Residential Apartment',
    elevation: 'G + 4 Elevation',
    stage: 'Completed & Occupied',
    image: sunview1,
    imagePosition: 'object-[center_65%]',
    gallery: [sunview1, sunview2],
    summary:
      'Completed residential apartment developed by Urmila Constructions at 385, R.K. Pally, Kolkata - 700 150. Features covered ground-level parking, front balconies with safety grilles, and distinctive textured stone-and-brick facade detailing.',
    specifications: [
      'Completed G + 4 residential apartment block',
      'Covered ground stilt parking with gated boundary entrance',
      'Textured exterior wall cladding and brick-finish elevation bands',
      'Occupied family apartments at 385, R.K. Pally, Kolkata - 700 150',
    ],
    amenities: [
      'Covered Stilt Parking',
      'Gated Entrance',
      'Occupied Community',
      '385, R.K. Pally Address',
    ],
  },
  {
    id: 'pramila-apartment',
    name: 'Pramila Apartment',
    category: 'Completed',
    statusLabel: 'Completed • Delivered',
    ribbonText: '252, R.K. Pally • Delivered',
    location: '252, R.K. Pally, Sonarpur, Kolkata - 700 150',
    price: 'Completed Residential Project',
    configurations: 'G + 4 Residential Apartment',
    elevation: 'G + 4 Elevation',
    stage: 'Completed & Occupied',
    image: pramila1,
    imagePosition: 'object-[center_58%]',
    gallery: [pramila1, pramila2],
    summary:
      'Completed residential apartment by Urmila Constructions at 252, R.K. Pally, Kolkata - 700 150. Showcases brick-tile architectural cladding, wide glazed window bays, a rooftop terrace pergola, and covered stilt parking.',
    specifications: [
      'Completed G + 4 residential building at 252, R.K. Pally',
      'Full brick-cladding front elevation with rooftop terrace railing',
      'Gated covered ground-floor stilt car & two-wheeler parking',
      'Wide aluminum-framed glazed windows across upper residential floors',
    ],
    amenities: [
      'Covered Stilt Parking',
      'Rooftop Pergola Terrace',
      'Gated Security Boundary',
      '252, R.K. Pally Address',
    ],
  },
  {
    id: 'sandhya-mahesh-apartment',
    name: 'Sandhya - Mahesh Apartment',
    category: 'Completed',
    statusLabel: 'Completed • Delivered',
    ribbonText: 'R.K. Pally • Mixed-Use',
    location: 'R.K. Pally, Sonarpur, Kolkata - 700 150',
    price: 'Completed Residential & Commercial',
    configurations: 'G + 4 Residential & Ground Shops',
    elevation: 'G + 4 Mixed-Use Block',
    stage: 'Completed & Occupied',
    image: sandhyaMahesh,
    gallery: [sandhyaMahesh],
    summary:
      'Completed residential-cum-commercial building constructed by Urmila Constructions at R.K. Pally, Kolkata - 700 150, integrating active ground-floor retail shops with three upper residential floors and rooftop terrace.',
    specifications: [
      'Completed G + 4 mixed-use building in R.K. Pally, Kolkata - 700 150',
      'Ground-floor commercial storefront bays with direct road frontage',
      'Three upper residential floors with recessed balconies',
      'Stone-cladding lower podium and weather-resistant upper exterior finish',
    ],
    amenities: [
      'Ground Commercial Frontage',
      'Recessed Residential Balconies',
      'Rooftop Terrace Access',
      'R.K. Pally Main Neighborhood',
    ],
  },
  {
    id: 'khirishtala-upcoming',
    name: 'Sonarpur Khirishtala Project',
    category: 'Upcoming',
    statusLabel: 'Upcoming Project',
    ribbonText: 'Opp. Sonarpur Municipality',
    location: 'Sonarpur Khirishtala, Opp. Sonarpur Municipality, Kolkata - 700 150',
    price: 'Upcoming Launch — Register Interest',
    configurations: 'Upcoming Residential Project',
    elevation: 'Concept Visualization',
    stage: 'Upcoming Development',
    image: upcomingKhirishtala,
    gallery: [upcomingKhirishtala],
    summary:
      'Upcoming residential apartment project located at Sonarpur Khirishtala, directly opposite Sonarpur Municipality. Contact Urmila Constructions or send a direct message to receive launch updates, floor plans, and booking information.',
    specifications: [
      'Prime municipal road location at Sonarpur Khirishtala',
      'Directly opposite Sonarpur Municipality landmark',
      'Planned covered ground parking & balcony-equipped residences',
      'Early enquiry & site-briefing registration now open',
    ],
    amenities: [
      'Opp. Sonarpur Municipality',
      'Central Khirishtala Connectivity',
      'Planned Covered Parking',
      'Early Registration Open',
    ],
  },
];

const ongoingCount = PROJECTS.filter((p) => p.category === 'Ongoing').length;
const completedCount = PROJECTS.filter((p) => p.category === 'Completed').length;
const upcomingCount = PROJECTS.filter((p) => p.category === 'Upcoming').length;

export const HERO_DATA = {
  headline:
    'Building Trusted Homes in Sonarpur with Quality & Consistency.',
  subcopy:
    'From completed residences across R.K. Pally to active construction at Missionpally and upcoming developments at Khirishtala — crafted with personal accountability by Urmila Constructions.',
  primaryCta: 'Explore Projects',
  secondaryCta: 'Book a Site Visit',
  bannerImage: heroBanner,
  stats: [
    { value: `${completedCount}`, label: 'Completed Apartments' },
    { value: `${ongoingCount}`, label: 'Ongoing Site' },
    { value: `${upcomingCount}`, label: 'Upcoming Project' },
  ],
};

export const FOUNDER_DATA = {
  name: 'Sandeep Kanu',
  title: 'Founder, Urmila Constructions',
  image: founderSandeep,
  quote:
    'Every building carrying the Urmila Constructions name is built on one promise: Believe in Quality & Consistency — from the foundation concrete to the final handover.',
  bio:
    'Based at Sonarpur, H.C. Sarani, South 24 Parganas, Kolkata - 700 150, Sandeep Kanu leads Urmila Constructions with direct, hands-on oversight across every site. With completed residential and mixed-use buildings already standing in R.K. Pally, active ongoing work in Missionpally, and a new project planned at Khirishtala opposite Sonarpur Municipality, every home reflects local trust and dependable execution.',
  experienceHighlights: [
    {
      metric: `${completedCount} Delivered`,
      title: 'Completed Projects in R.K. Pally',
      detail:
        'Sunview Apartment (385, R.K. Pally), Pramila Apartment (252, R.K. Pally), and Sandhya - Mahesh Apartment (R.K. Pally) — built and occupied.',
    },
    {
      metric: 'Ongoing Site',
      title: 'Missionpally, Opp. Sarada Vidyapith',
      detail:
        'Active G+4 residential construction with solid RCC column-beam structure and open site inspections for prospective buyers.',
    },
    {
      metric: 'Upcoming',
      title: 'Khirishtala, Opp. Municipality',
      detail:
        'Upcoming project in prime Sonarpur Khirishtala opposite Sonarpur Municipality — early enquiries and site visits open.',
    },
    {
      metric: 'Direct Access',
      title: 'Founder-Led Supervision',
      detail:
        'Direct communication with Sandeep Kanu (+91 87770 66045) for honest project details, site visits, and documentation.',
    },
  ],
  deliveredMilestones: [
    {
      tag: '385, R.K. Pally',
      name: 'Sunview Apartment',
      summary:
        'Completed G+4 residential apartment with covered ground stilt parking, gated entry, and textured stone-and-brick facade.',
    },
    {
      tag: '252, R.K. Pally',
      name: 'Pramila Apartment',
      summary:
        'Completed G+4 boutique residence featuring brick-tile cladding, wide window bays, covered stilt parking, and rooftop pergola.',
    },
    {
      tag: 'R.K. Pally',
      name: 'Sandhya - Mahesh Apartment',
      summary:
        'Completed G+4 mixed-use building pairing ground-level retail shops with three upper residential floors.',
    },
  ],
};

export const QUALITY_PILLARS = [
  {
    id: 'quality-structure',
    badge: 'QUALITY & CONSISTENCY',
    headline: 'Solid Structural Execution & Honest Local Presence.',
    description:
      'Every project by Urmila Constructions — from completed apartments in R.K. Pally to active RCC work in Missionpally — is supervised directly by Sandeep Kanu to maintain consistent material standards and neighborhood reliability.',
    highlightStat: 'SONARPUR, KOLKATA - 700 150',
    highlightSub: 'Missionpally • R.K. Pally • Khirishtala • H.C. Sarani',
    image: qualityInterior,
  },
  {
    id: 'site-transparency',
    badge: 'OPEN SITE INSPECTIONS',
    headline: 'Inspect Our Ongoing & Completed Buildings in Person.',
    description:
      'See our finished apartments at 385 & 252 R.K. Pally or tour the ongoing construction site opposite Sarada Vidyapith School in Missionpally before making your decision.',
    highlightStat: '+91 87770 66045',
    highlightSub: 'Call or Message Sandeep Kanu Directly for Any Project',
    image: pramila1,
  },
];
