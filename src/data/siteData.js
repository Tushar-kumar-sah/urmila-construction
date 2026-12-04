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
import maaTaraFront from '../assets/images/maa-tara-front.jpg';
import maaTaraSide from '../assets/images/maa-tara-side.jpg';
import upcomingKhirishtala from '../assets/images/upcoming-khirishtala.jpg';
import upcomingPowerhouse from '../assets/images/upcoming-powerhouse.jpg';
import dasguptaElevation from '../assets/images/dasgupta-elevation.jpg';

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
    price: 'Enquire for Availability',
    configurations: 'G + 4 Residential Building',
    elevation: 'G + 4 RCC Structure',
    stage: 'RCC & Brickwork Active',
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
    price: 'Completed Project',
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
    price: 'Completed Project',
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
    price: 'Residential & Retail',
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
    id: 'baikunthpur-maa-tara',
    name: 'Maa Tara Apartment (Baikunthpur)',
    category: 'Completed',
    statusLabel: 'Completed • Delivered',
    ribbonText: 'Baikunthpur • Delivered',
    location: 'Baikunthpur, Sonarpur, Kolkata - 700 150',
    price: 'Completed Project',
    configurations: 'G + 3 Residential & Ground Retail',
    elevation: 'G + 3 Elevation',
    stage: 'Completed & Occupied',
    image: maaTaraFront,
    gallery: [maaTaraFront, maaTaraSide],
    summary:
      'Completed G+3 residential-cum-retail apartment (Maa Tara Apt.) constructed by Urmila Constructions at Baikunthpur, Sonarpur. Features covered ground stilt parking, street-facing retail shutters, and ventilated balconies.',
    specifications: [
      'Completed G + 3 residential-cum-commercial building at Baikunthpur',
      'Cream and slate-blue exterior elevation with weather-resistant finish',
      'Ground-floor retail shopfront bays alongside covered stilt car parking',
      'Front and side balconies with steel safety railings and sunshades',
    ],
    amenities: [
      'Baikunthpur Project',
      'Covered Stilt Parking',
      'Ground Retail Frontage',
      'Occupied Residential Floors',
    ],
  },
  {
    id: 'khirishtala-upcoming',
    name: 'Sonarpur Khirishtala Project',
    category: 'Upcoming',
    statusLabel: 'Upcoming Project',
    ribbonText: 'Opp. Sonarpur Municipality',
    location: 'Sonarpur Khirishtala, Opp. Sonarpur Municipality, Kolkata - 700 150',
    price: 'Register for Updates',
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
  {
    id: 'near-powerhouse-upcoming',
    name: 'Near Powerhouse Project',
    category: 'Upcoming',
    statusLabel: 'Upcoming Project',
    ribbonText: 'Near Powerhouse • Sonarpur',
    location: 'Near Powerhouse, Sonarpur, Kolkata - 700 150',
    price: 'Register for Updates',
    configurations: 'G + 4 Residential & Ground Retail',
    elevation: 'G + 4 Elevation',
    stage: 'Upcoming Development',
    image: upcomingPowerhouse,
    gallery: [upcomingPowerhouse],
    summary:
      'Upcoming G + 4 residential-cum-retail apartment project near Powerhouse in Sonarpur. Register your interest or send a direct message to receive project launch updates, floor plan details, and booking schedules.',
    specifications: [
      'G + 4 residential-cum-retail architectural elevation near Powerhouse, Sonarpur',
      'Four upper residential balcony floors with glass railings & framed windows',
      'Ground-floor retail shutter bays with gated boundary and covered parking access',
      'Direct founder consultation open for early enquiries',
    ],
    amenities: [
      'Near Powerhouse Landmark',
      'G + 4 Elevation',
      'Ground Retail & Parking',
      'Early Registration Open',
    ],
  },
  {
    id: 'dasgupta-apartment-upcoming',
    name: 'Dasgupta Apartment',
    category: 'Upcoming',
    elevationOnly: true,
    statusLabel: 'Upcoming Project',
    ribbonText: 'Upcoming Project',
    location: 'Sonarpur, South 24 Parganas, Kolkata - 700 150',
    price: 'Register for Updates',
    configurations: 'G + 3 Residential & Ground Retail',
    elevation: 'G + 3',
    stage: 'Upcoming Development',
    image: dasguptaElevation,
    gallery: [dasguptaElevation],
    summary:
      'Upcoming G + 3 residential-cum-retail apartment project (Dasgupta Apartment) by Urmila Constructions, featuring three upper residential floors with glass-railed balconies above ground-floor shutter bays and gated residential access.',
    specifications: [
      'G + 3 residential-cum-retail building elevation',
      'Three upper residential floors with glass balconies & framed windows',
      'Ground-floor commercial shutter bays with separate gated residential entrance',
      'Direct founder enquiry open for floor plans, pricing & launch updates',
    ],
    amenities: [
      'G + 3 Elevation',
      'Glass Balcony Frontage',
      'Ground Retail Bays',
      'Early Enquiry Open',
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
    'From completed residences across R.K. Pally and Baikunthpur to active construction at Missionpally and upcoming projects at Khirishtala & Near Powerhouse — crafted by Urmila Constructions.',
  primaryCta: 'Explore Projects',
  secondaryCta: 'Book a Site Visit',
  bannerImage: heroBanner,
  stats: [
    { value: `${completedCount}`, label: 'Completed Apartments' },
    { value: `${ongoingCount}`, label: 'Ongoing Site' },
    { value: `${upcomingCount}`, label: 'Upcoming Projects' },
  ],
};

export const FOUNDER_DATA = {
  name: 'Sandeep Kanu',
  title: 'Founder, Urmila Constructions',
  image: founderSandeep,
  quote:
    'Every building carrying the Urmila Constructions name is built on one promise: Believe in Quality & Consistency — from the foundation concrete to the final handover.',
  bio:
    'Based at Sonarpur, H.C. Sarani, South 24 Parganas, Kolkata - 700 150, Sandeep Kanu leads Urmila Constructions with direct, hands-on oversight across every site. With completed residential and mixed-use buildings across R.K. Pally and Baikunthpur, active ongoing construction in Missionpally, and upcoming projects at Khirishtala, Near Powerhouse, and Dasgupta Apartment, every home reflects local trust and dependable execution.',
  experienceHighlights: [
    {
      metric: `${completedCount} Delivered`,
      title: 'Completed Projects in Sonarpur',
      detail:
        'Sunview Apartment, Pramila Apartment, Sandhya - Mahesh Apartment (R.K. Pally) and Maa Tara Apartment (Baikunthpur) — built and occupied.',
    },
    {
      metric: 'Ongoing Site',
      title: 'Missionpally, Opp. Sarada Vidyapith',
      detail:
        'Active G+4 residential construction with solid RCC column-beam structure and open site inspections for prospective buyers.',
    },
    {
      metric: `${upcomingCount} Upcoming`,
      title: 'Khirishtala, Powerhouse & Dasgupta Apt.',
      detail:
        'Upcoming residential developments at Sonarpur Khirishtala, Near Powerhouse, and Dasgupta Apartment (G+3) — early enquiries open.',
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
    {
      tag: 'Baikunthpur',
      name: 'Maa Tara Apartment (Baikunthpur)',
      summary:
        'Completed G+3 residential-cum-retail apartment with ground-floor shop bays, covered stilt parking, and occupied homes.',
    },
  ],
};

export const QUALITY_PILLARS = [
  {
    id: 'quality-structure',
    badge: 'QUALITY & CONSISTENCY',
    headline: 'Solid Structural Execution & Honest Local Presence.',
    description:
      'Every project by Urmila Constructions — from completed apartments in R.K. Pally & Baikunthpur to active RCC work in Missionpally — is supervised directly by Sandeep Kanu to maintain consistent material standards.',
    highlightStat: 'SONARPUR, KOLKATA - 700 150',
    highlightSub: 'R.K. Pally • Baikunthpur • Missionpally • Khirishtala • Powerhouse',
    image: qualityInterior,
  },
  {
    id: 'site-transparency',
    badge: 'OPEN SITE INSPECTIONS',
    headline: 'Inspect Our Ongoing & Completed Buildings in Person.',
    description:
      'See our finished apartments at R.K. Pally and Baikunthpur or tour the ongoing construction site opposite Sarada Vidyapith School in Missionpally before making your decision.',
    highlightStat: '+91 87770 66045',
    highlightSub: 'Call or Message Sandeep Kanu Directly for Any Project',
    image: pramila1,
  },
];
