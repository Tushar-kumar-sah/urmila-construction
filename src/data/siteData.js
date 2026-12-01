import heroBanner from '../assets/images/hero-banner.jpg';
import founderSandeep from '../assets/images/founder-sandeep.jpg';
import qualityInterior from '../assets/images/quality-interior.jpg';
import projectEnclave from '../assets/images/project-enclave.jpg';
import projectGreencrest from '../assets/images/project-greencrest.jpg';
import projectResidency from '../assets/images/project-residency.jpg';
import projectHeritage from '../assets/images/project-heritage.jpg';
import projectHorizon from '../assets/images/project-horizon.jpg';
import projectGardenia from '../assets/images/project-gardenia.jpg';

export const COMPANY_INFO = {
  name: 'Urmila Constructions',
  shortName: 'UC',
  tagline: 'Believe in Quality & Consistency',
  founderName: 'Sandeep Kanu',
  founderRole: 'Founder & Managing Director',
  phoneDisplay: '+91 87770 66045',
  phoneRaw: '8777066045',
  phoneHref: 'tel:+918777066045',
  email: 'info@urmilaconstructions.in',
  addressLine1: 'Sonarpur, H.C. Sarani',
  addressLine2: 'South 24 Parganas, Kolkata - 700 150',
  fullAddress: 'Sonarpur, H.C. Sarani, South 24 Parganas, Kolkata - 700 150',
  officeHours: 'Mon – Sun: 9:30 AM to 7:00 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sonarpur+H.C.+Sarani+Kolkata+700150',
};

export function getWhatsAppUrl(message) {
  const defaultMsg =
    'Hello Urmila Constructions, I would like to know more about your residential projects in Sonarpur, Kolkata.';
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/91${COMPANY_INFO.phoneRaw}?text=${encoded}`;
}

export const HERO_DATA = {
  headline:
    'Experience enduring comfort with Urmila Constructions, crafted homes built on quality & consistency.',
  subcopy:
    'Thoughtfully engineered residential sanctuaries across Sonarpur & South Kolkata — designed for natural light, lasting structure, and peace of mind.',
  primaryCta: 'Explore Projects',
  secondaryCta: 'Book a Site Visit',
  bannerImage: heroBanner,
  stats: [
    { value: '12 +', label: 'Years of Experience' },
    { value: '14 +', label: 'Projects Delivered' },
    { value: '450 +', label: 'Happy Families' },
  ],
};

export const FOUNDER_DATA = {
  name: 'Sandeep Kanu',
  title: 'Founder & Principal Builder',
  image: founderSandeep,
  experienceYears: '12+ Years',
  projectsDeliveredCount: '14+ Residential Landmarks',
  totalAreaDelivered: '1.85 Lakh+ Sq. Ft.',
  familiesHoused: '450+ Families',
  quote:
    'A home is a family’s most cherished milestone. Every brick, beam, and handover date at Urmila Constructions carries our personal commitment to quality and consistency.',
  bio:
    'Headquartered at H.C. Sarani in Sonarpur, Kolkata, Sandeep Kanu founded Urmila Constructions with a clear principle: deliver transparent, structurally resilient, and thoughtfully planned homes at honest value. Over a decade of hands-on site supervision and engineering discipline has earned the trust of hundreds of families across South 24 Parganas and South Kolkata.',
  experienceHighlights: [
    {
      metric: '12+ Years',
      title: 'Hands-On Construction Legacy',
      detail: 'Over a decade of residential, boutique apartment, and mixed-use development across Sonarpur, Rajpur & South Kolkata.',
    },
    {
      metric: '14+ Projects',
      title: 'Successfully Delivered',
      detail: 'Consistent track record of completed G+3, G+4 & G+5 residences with clear titles, mutation support & occupied communities.',
    },
    {
      metric: '1.85L+ Sq. Ft.',
      title: 'Quality Living Spaces Built',
      detail: 'Engineered with earthquake-resistant RCC frames, branded sanitaryware, and Vastu-conscious ventilation.',
    },
    {
      metric: '100%',
      title: 'On-Time & Legal Clarity',
      detail: 'Transparent documentation, approved municipal sanctions, and direct founder accountability from booking to key handover.',
    },
  ],
  deliveredMilestones: [
    {
      year: '2024',
      name: 'Urmila Residency, Subhashgram',
      summary: '24 boutique 2 & 3 BHK residences delivered ahead of festive schedule with covered stilt parking.',
    },
    {
      year: '2022',
      name: 'Urmila Heritage Villa, Rajpur',
      summary: '18 residential apartments & ground retail bays — fully occupied community with 24×7 power backup.',
    },
    {
      year: '2020',
      name: 'Urmila Ananda Bhavan, H.C. Sarani',
      summary: '16 spacious family homes steps away from Sonarpur Junction & daily conveniences.',
    },
    {
      year: '2017',
      name: 'Urmila Shanti Niketan, Kamalgazi',
      summary: '12 sunlit corner apartments engineered for cross-ventilation and long-term structural durability.',
    },
  ],
};

export const PROJECT_STATUSES = ['All', 'Ongoing', 'Completed', 'Upcoming'];

export const PROJECTS = [
  {
    id: 'urmila-enclave',
    name: 'Urmila Enclave',
    category: 'Ongoing',
    statusLabel: 'Under Construction',
    ribbonText: 'Prime H.C. Sarani Flagship Address',
    location: 'H.C. Sarani, Sonarpur, Kolkata - 700 150',
    price: 'Starting from ₹39.5 Lakhs',
    configurations: '2 & 3 BHK Boutique Flats',
    area: '920 – 1,340 Sq. Ft.',
    floors: 'G + 4 Elevation',
    totalUnits: '16 Exclusive Units',
    possession: 'December 2026',
    image: projectEnclave,
    summary:
      'Located right along the serene H.C. Sarani corridor in Sonarpur, Urmila Enclave blends warm stone-textured elevation with airy glass balconies, gated security, and rapid access to Sonarpur Station and EM Bypass.',
    specifications: [
      'Earthquake-resistant RCC framed structure with Fe550D TMT bars',
      'Double-charged vitrified tile flooring across living, dining & bedrooms',
      'Granite kitchen platform with stainless steel sink & glazed wall dado',
      'Branded modular switches, concealed copper wiring & AC points in all rooms',
      '6-passenger automatic elevator & 24×7 DG backup for common zones',
    ],
    amenities: [
      'Covered Stilt Parking',
      '24×7 CCTV & Security Cabin',
      'Automatic Passenger Lift',
      'Rainwater Harvesting',
      'Vastu-Compliant Layouts',
      'Rooftop Sit-Out Deck',
    ],
  },
  {
    id: 'urmila-green-crest',
    name: 'Urmila Green Crest',
    category: 'Ongoing',
    statusLabel: 'Under Construction',
    ribbonText: 'Signature Rooftop Garden Living',
    location: 'Kamalgazi – Sonarpur Link Road, South 24 Parganas',
    price: 'Starting from ₹44 Lakhs',
    configurations: '2 & 3 BHK + Terrace Garden',
    area: '985 – 1,420 Sq. Ft.',
    floors: 'G + 5 Elevation',
    totalUnits: '20 Spacious Residences',
    possession: 'March 2027',
    image: projectGreencrest,
    summary:
      'Designed around fresh air and natural daylight, Urmila Green Crest features a landscaped pergola rooftop lounge, wide cantilevered balconies, and swift connectivity to Shahid Khudiram Metro & Kamalgazi Crossing.',
    specifications: [
      'Weather-shield exterior acrylic emulsion with champagne-gold architectural trims',
      'Anti-skid ceramic tiles in balconies and modern sanitaryware (Jaquar / Hindware)',
      'Flush laminated main door with biometric-ready mortise lock provision',
      'Overhead & underground deep tube-well water supply with filtration',
      'Dedicated EV charging point readiness in stilt parking bays',
    ],
    amenities: [
      'Pergola Terrace Garden',
      'EV Charging Readiness',
      'Paved Landscaped Driveway',
      'Intercom & CCTV Access',
      'Power Backup Generator',
      'Community Multi-Use Hall',
    ],
  },
  {
    id: 'urmila-residency',
    name: 'Urmila Residency',
    category: 'Completed',
    statusLabel: 'Delivered • 100% Occupied',
    ribbonText: '100% On-Time Handover 2024',
    location: 'Subhashgram, Sonarpur, Kolkata - 700 147',
    price: 'Delivered & Occupied (2024)',
    configurations: '2 & 3 BHK Family Homes',
    area: '880 – 1,260 Sq. Ft.',
    floors: 'G + 3 Boutique Block',
    totalUnits: '18 Happy Families',
    possession: 'Handed Over (2024)',
    image: projectResidency,
    summary:
      'A flourishing, fully occupied residential address in Subhashgram delivered right on commitment. Residents enjoy quiet tree-lined surroundings, dedicated covered parking, and effortless daily commute to Sonarpur & Garia.',
    specifications: [
      'Delivered with Completion Certificate (CC) & complete mutation assistance',
      'Weather-tested exterior terracotta & ivory architectural finish',
      '3-side open cross-ventilation orientation for every apartment',
      'Heavy-duty UPVC / anodized sliding windows with mosquito mesh track',
      'Dedicated security desk & paved interlocking courtyard',
    ],
    amenities: [
      '100% Clear Legal Title',
      'Covered Car & Two-Wheeler Parking',
      '24×7 Security Guard Desk',
      'Automatic Elevator',
      'Submersible & Municipal Water',
      'Active Residents Association',
    ],
  },
  {
    id: 'urmila-heritage-villa',
    name: 'Urmila Heritage Villa',
    category: 'Completed',
    statusLabel: 'Delivered • Landmark Asset',
    ribbonText: 'Delivered Mixed-Use Milestone',
    location: 'Rajpur – Sonarpur Main Road, Kolkata - 700 149',
    price: 'Delivered & Occupied (2022)',
    configurations: '2 & 3 BHK + Ground Retail Bays',
    area: '950 – 1,380 Sq. Ft.',
    floors: 'G + 3 Mixed-Use',
    totalUnits: '14 Homes + 4 Retail Shops',
    possession: 'Handed Over (2022)',
    image: projectHeritage,
    summary:
      'Combining classic South Kolkata architectural cornices with modern engineering, Urmila Heritage Villa stands on Rajpur Main Road—housing thriving ground-floor retail storefronts and serene family residences above.',
    specifications: [
      'Classical heritage-inspired cornice mouldings & mahogany exterior accents',
      'Independent residential elevator lobby separate from retail access',
      'Concealed plumbing with branded CP fittings & solar-ready roof ducting',
      'High-strength M25 concrete grade structural framework',
      'Wide ornamental iron-and-glass balconies overlooking greenery',
    ],
    amenities: [
      'Main Road Commercial Frontage',
      'Separate Residential Lobby',
      'Power Backup System',
      'CCTV Perimeter Monitoring',
      '24×7 Water Supply',
      'Zero Maintenance Surprises',
    ],
  },
  {
    id: 'urmila-horizon',
    name: 'Urmila Horizon',
    category: 'Upcoming',
    statusLabel: 'Upcoming • Pre-Launch',
    ribbonText: 'Pre-Launch Priority Bookings',
    location: 'Near Sonarpur Junction & EM Bypass Link, Kolkata',
    price: 'Pre-Launch Offer — Request Pricing',
    configurations: '2, 3 & Penthouse Residences',
    area: '1,020 – 1,680 Sq. Ft.',
    floors: 'G + 6 Signature Tower',
    totalUnits: '24 Luxury Apartments',
    possession: 'Targeted Late 2028',
    image: projectHorizon,
    summary:
      'Our most ambitious upcoming landmark near the EM Bypass Southern Extension—featuring a double-height glass arrival lobby, tranquil water-court landscaping, and expansive skyline balconies crafted for modern urban families.',
    specifications: [
      'Double-height designer entrance lounge with reception concierge desk',
      'Refined champagne-gold facade bands with acoustic-insulated glazing',
      'Smart-home compatible distribution boards & video door phone readiness',
      'Dual-staircase & twin automatic lift core with fire-safety compliance',
      'Landscaped reflecting pool courtyard & senior citizen seating pergola',
    ],
    amenities: [
      'Double-Height Arrival Lobby',
      'Reflecting Pool Courtyard',
      'Indoor Fitness & Yoga Zone',
      'Twin High-Speed Lifts',
      'Visitor Parking Bays',
      'Rooftop Sky Lounge',
    ],
  },
  {
    id: 'urmila-gardenia',
    name: 'Urmila Gardenia',
    category: 'Upcoming',
    statusLabel: 'Upcoming • Register Interest',
    ribbonText: 'Lush Green Lifestyle Enclave',
    location: 'Baruipur – Sonarpur Growth Corridor, South 24 Parganas',
    price: 'Register for Early-Bird Price',
    configurations: '2 & 3 BHK Garden-Facing Flats',
    area: '890 – 1,290 Sq. Ft.',
    floors: 'G + 4 Twin Blocks',
    totalUnits: '28 Garden Homes',
    possession: 'Targeted Mid 2028',
    image: projectGardenia,
    summary:
      'Conceived as a green low-density community along the rapidly appreciating Sonarpur–Baruipur corridor, Urmila Gardenia pairs flower-draped balconies, a central landscaped promenade, and accessible family pricing.',
    specifications: [
      'Built-in balcony planter troughs & wide sliding patio doors',
      'Low-VOC eco-friendly interior paints & daylight-maximized floor plans',
      'Dedicated children’s safe play zone away from vehicular driveway',
      'Solar lighting across common pathways, boundary wall & terrace',
      'Approved bank-loan eligibility planning with leading public & private banks',
    ],
    amenities: [
      'Central Landscaped Walkway',
      'Kids Play Courtyard',
      'Terrace Pergola Decks',
      'Solar Common Lighting',
      'Rainwater Harvesting Pit',
      '24×7 Gated Security',
    ],
  },
];

export const QUALITY_PILLARS = [
  {
    id: 'quality-time',
    badge: 'QUALITY & CONSISTENCY',
    headline: 'Delivered On Time, Crafted to Last Generations.',
    description:
      'Say goodbye to uncertain timelines and hidden compromises. Every Urmila Constructions home undergoes multi-stage structural curing checks, branded material verification, and direct supervision by founder Sandeep Kanu.',
    highlightStat: 'ALWAYS ON TIME',
    highlightSub: 'Transparent Milestone Schedule & Handover Integrity',
    image: qualityInterior,
  },
  {
    id: 'craft-finish',
    badge: 'SUPERIOR SPECIFICATIONS',
    headline: 'Thoughtful Layouts, Natural Light & Honest Finishes.',
    description:
      'From earthquake-resilient RCC framing and moisture-protected foundations to rich wood joinery, vitrified flooring, and Vastu-balanced airflow — we build homes we would proudly live in ourselves.',
    highlightStat: '100% VERIFIED',
    highlightSub: 'Branded Steel, Cement, Sanitaryware & Clear Titles',
    image: heroBanner,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'From our very first site visit at Sonarpur to receiving our keys, Sandeep ji kept every promise on material quality and handover timing. Our family couldn’t be happier.',
    author: 'Mr. Subhajit & Mrs. Ananya Chatterjee',
    project: 'Urmila Residency, Subhashgram',
    tag: 'Homeowner Since 2024',
  },
  {
    id: 2,
    quote:
      'What sets Urmila Constructions apart is complete transparency—zero hidden costs, genuine bank loan support, and solid construction that stays cool and seepage-free even in heavy monsoons.',
    author: 'Mr. Debashis Banerjee',
    project: 'Urmila Heritage Villa, Rajpur',
    tag: 'Homeowner & Retail Partner',
  },
  {
    id: 3,
    quote:
      'We booked our 3 BHK at Urmila Enclave after inspecting their previously completed buildings nearby. Seeing the happy residents and clean maintenance gave us instant confidence.',
    author: 'Mrs. Moumita & Mr. Arindam Dey',
    project: 'Urmila Enclave, H.C. Sarani',
    tag: 'Upcoming Resident',
  },
];
