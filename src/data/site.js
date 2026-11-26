/**
 * Every fact on this site lives here and was taken from the live site,
 * shiridisaisolars.com (home, services, about, contact, FAQ, calculator,
 * /landing and the PM Surya Ghar blog guide), as read on 25 Nov 2026.
 * Change business facts here only; components never hard-code them.
 */

export const company = {
  name: 'Shri Shiridi Sai Solar',
  shortName: 'Shiridi Sai Solar',
  tagline: 'Smarter solar solutions for homes and businesses.',
  phones: [
    { label: '+91 90637 58507', href: 'tel:+919063758507' },
    { label: '+91 94908 72456', href: 'tel:+919490872456' },
  ],
  whatsappNumber: '919063758507',
  email: 'info@shiridisaisolars.com',
  address: ['Plot No 21, CTO Colony', 'Vijayawada, Krishna District', 'Andhra Pradesh – 520001'],
  mapUrl: 'https://maps.google.com/maps?q=16.5062,80.6480&z=17&hl=en',
  hours: [
    { days: 'Mon – Sat', time: '9:30 AM – 6:30 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  regions: 'Andhra Pradesh & Telangana',
}

/* About page and home page agree on these two figures. Years-in-business and
   cities-served differ between pages on the live site (18+ vs 10+, 20+ vs 15),
   so they are left out until the company confirms them. */
export const stats = [
  { value: 200, suffix: '+', label: 'Successful installations' },
  { value: 50, suffix: '+', label: 'Expert team members' },
  { value: 25, suffix: ' yr', label: 'Power-output warranty on panels' },
  { value: 78, prefix: '₹', suffix: 'k', label: 'Max. PM Surya Ghar subsidy' },
]

export const certifications = [
  'MNRE Approved Installer',
  'ISO 9001:2015 Quality Management',
  'ISO 14001 Environmental Management',
  'BIS Certified Solar Panels',
  'Electrical Safety Standards',
]

export const serviceAreas = [
  'Vijayawada',
  'Guntur',
  'Visakhapatnam',
  'Hyderabad',
  'Secunderabad',
  'Krishna District',
  'Guntur District',
  'Visakhapatnam District',
  'Rangareddy District',
  'Medchal-Malkajgiri',
  'Warangal',
  'Karimnagar',
]

export const solutions = {
  residential: {
    id: 'residential',
    eyebrow: 'Residential solar',
    title: 'Your roof, running your home.',
    range: '3–10',
    rangeUnit: 'kW systems',
    intro:
      'Complete rooftop solar for homes, designed around your roof and your bill — with PM Surya Ghar subsidy assistance from application to credit.',
    features: [
      ['Rooftop installation', 'Designed for your roof space and shading.'],
      ['Grid-tied systems', 'Use solar first, draw from the grid only when needed.'],
      ['Battery backup options', 'Keep power on during outages.'],
      ['Smart monitoring', 'See what your system generates.'],
    ],
    from: '₹1,50,000',
    cta: 'Get a home solar quote',
  },
  commercial: {
    id: 'commercial',
    eyebrow: 'Commercial solar',
    title: 'Lower operating costs, built into the building.',
    range: '10–100',
    rangeUnit: 'kW systems',
    intro:
      'Rooftop solar for offices, shops, schools and hospitals — engineered for daytime loads, with net metering and ROI analysis before you commit.',
    features: [
      ['Commercial rooftops', 'Layouts that work around equipment and access.'],
      ['Net metering', 'Export surplus power and offset your bill.'],
      ['Energy optimisation', 'System sizing matched to your load profile.'],
      ['ROI analysis', 'Know the payback before installation.'],
    ],
    from: '₹5,00,000',
    cta: 'Get a commercial quote',
  },
  industrial: {
    id: 'industrial',
    eyebrow: 'Industrial solar',
    title: 'Heavy-duty solar for manufacturing.',
    range: '100 kW – 1 MW+',
    features: ['Ground-mounted arrays', 'High-efficiency panels', 'Industrial monitoring', 'Maintenance contracts'],
    from: '₹25,00,000',
  },
}

export const howSolarWorks = [
  {
    key: 'capture',
    device: 'Solar panels',
    title: 'Panels capture sunlight',
    short: 'Rooftop panels turn sunlight into DC power, even on cloudy days at lower output.',
    body: 'Photovoltaic cells in your rooftop panels turn sunlight into direct-current (DC) electricity. They still generate on cloudy days, at reduced output — typically 10–25% of full capacity.',
  },
  {
    key: 'convert',
    device: 'Inverter',
    title: 'The inverter converts it',
    short: 'A grid-tie inverter turns that DC into the AC your home uses.',
    body: 'A grid-tie inverter changes DC into the alternating current (AC) that your wiring, lights and appliances use, and keeps it in step with the grid.',
  },
  {
    key: 'power',
    device: 'Your home',
    title: 'Your home runs on sunshine',
    short: 'Lights, fans and AC use solar first, so you buy far less from the grid.',
    body: 'Solar power feeds your main distribution board, so lights, fans, air-conditioning and appliances use it first and you buy far less from the grid.',
  },
  {
    key: 'export',
    device: 'Net meter & grid',
    title: 'Surplus flows to the grid',
    short: 'A two-way DISCOM net meter records it and credits it in your bill.',
    body: 'A two-way net meter fitted by your DISCOM records what you export and import; the difference is settled in your bill. Grid-tied systems switch off during power cuts for safety — add a battery if you need backup.',
  },
]

export const processSteps = [
  { title: 'Enquiry', body: 'Call, WhatsApp or send the form. Tell us about your roof and your monthly bill.' },
  { title: 'Free site survey', body: 'Our team visits, checks roof space and shading, and gives you a customised quote.' },
  { title: 'System design', body: 'Professional system design with 3D modelling and optimisation for your site.' },
  { title: 'Subsidy & approvals', body: 'We handle PM Surya Ghar paperwork and DISCOM feasibility with you.' },
  { title: 'Installation', body: 'Expert installation and commissioning — typically 1–3 days for homes, 3–7 days for commercial.' },
  { title: 'Net meter & support', body: 'Net meter connection, then regular maintenance, monitoring and 24/7 support.' },
]

/* PM Surya Ghar — from the company's own subsidy guide on the live site. */
export const subsidy = {
  max: '₹78,000',
  slabs: [
    { size: '1 kW', amount: '₹30,000' },
    { size: '2 kW', amount: '₹60,000' },
    { size: '3 kW and above', amount: '₹78,000', note: 'fixed cap' },
  ],
  eligibility: [
    'Indian citizen who owns the house or apartment',
    'At least 100 sq ft of shadow-free roof',
    'Active electricity connection in your name',
    'No solar subsidy claimed before',
    'Installation by an MNRE-approved installer',
  ],
  notEligible: 'Commercial and industrial buildings are not covered — they may qualify for accelerated depreciation benefits instead.',
  documents: [
    'Aadhaar card',
    'Latest electricity bill (in your name)',
    'Bank passbook or cancelled cheque',
    'Property ownership proof',
    'Passport-size photo',
    'Aadhaar-linked mobile number & email',
  ],
  steps: [
    ['Register', 'On pmsuryaghar.gov.in with your mobile number.'],
    ['Apply', 'Upload your electricity bill, choose capacity and an MNRE-approved installer.'],
    ['Feasibility', 'Your DISCOM inspects the site and issues approval.'],
    ['Install', 'We install the system; DISCOM fits the net meter.'],
    ['Get credited', 'Subsidy is paid by Direct Benefit Transfer to your bank account.'],
  ],
  timeline: 'Around 60–75 days from application to subsidy in your bank.',
  officialUrl: 'https://pmsuryaghar.gov.in',
}

/* Calculator assumptions copied from the live site's solar calculator:
   1 kW per ₹1,000 of monthly bill (rounded up), ₹75,000 per kW installed,
   85% of the bill saved, and the subsidy slabs above (residential only). */
export const calculator = {
  costPerKw: 75000,
  billPerKw: 1000,
  savingsShare: 0.85,
  roofM2PerKw: [8, 10],
  minBill: 500,
  maxBill: 25000,
  defaultBill: 3000,
}

/* The two installations described as "Real Success Stories" in the company's
   PM Surya Ghar guide. Add photos at /public/images/projects/<file> and set image. */
export const projects = [
  {
    place: 'Benz Circle, Vijayawada',
    type: 'Residential rooftop',
    size: '3 kW',
    image: null,
    facts: [
      ['System cost', '₹1,80,000'],
      ['PM Surya Ghar subsidy', '₹78,000'],
      ['Final cost', '₹1,02,000'],
      ['Monthly savings', '₹1,500'],
    ],
  },
  {
    place: 'Labbipet, Vijayawada',
    type: 'Residential rooftop',
    size: '2 kW',
    image: null,
    facts: [
      ['System cost', '₹1,20,000'],
      ['PM Surya Ghar subsidy', '₹60,000'],
      ['Final cost', '₹60,000'],
      ['Monthly savings', '₹1,200'],
    ],
  },
]

/* Quotes published with the case studies above on the live site. */
export const testimonials = [
  {
    quote: 'Best decision ever! My electricity bill dropped from ₹3,500 to ₹800. The subsidy made it super affordable.',
    name: 'Ramesh Kumar',
    role: 'Homeowner · Benz Circle, Vijayawada',
    highlight: ['₹3,500 → ₹800', 'monthly electricity bill'],
  },
  {
    quote: 'Shri Shiridi Sai Solar handled everything — from application to installation. Got subsidy in my bank within a month!',
    name: 'Lakshmi Devi',
    role: 'Teacher · Labbipet, Vijayawada',
    highlight: ['Application to installation', 'all handled for her'],
  },
]

export const about = {
  story: [
    'Founded with a clear mission: to make solar energy accessible and affordable for households and businesses across Andhra Pradesh and Telangana.',
    'What began as a small team of passionate engineers has grown into one of the region’s trusted solar installation companies, based in Vijayawada and serving both Telugu states.',
  ],
  mission:
    'To accelerate the adoption of solar energy across Andhra Pradesh and Telangana by delivering affordable, reliable and sustainable solar solutions.',
  vision: 'To become a leading solar energy company in the Telugu states, driving the region’s transition to clean, renewable energy.',
  values: [
    ['Quality first', 'Premium components and materials for long-lasting performance.'],
    ['Customer satisfaction', 'Dedicated support, reliable service and timely maintenance.'],
    ['Innovation', 'The latest solar technology and industry best practice.'],
    ['Sustainability', 'A cleaner, greener future for generations to come.'],
  ],
}

export const faqs = [
  {
    group: 'Installation',
    items: [
      ['How long does solar panel installation take?', 'Residential installations typically take 1–3 days, commercial projects 3–7 days, and industrial installations 1–2 weeks, depending on system size and complexity.'],
      ['What is the warranty on solar panels?', 'Panels come with a 25-year warranty on power output and a 10-year warranty on materials and workmanship. Inverters carry a 5–10 year warranty.'],
      ['How much space do I need?', 'A 1 kW system needs roughly 8–10 square metres of roof space. Most homes need 20–50 square metres, depending on system size.'],
    ],
  },
  {
    group: 'Cost & subsidy',
    items: [
      ['How much can I save with solar panels?', 'Most customers save 70–90% on their electricity bills. A typical 5 kW residential system can save ₹6,000–₹10,000 per month, depending on your usage.'],
      ['What government subsidy is available?', 'The PM Surya Ghar scheme provides up to ₹78,000 for residential installations. Commercial and industrial projects may qualify for accelerated depreciation benefits.'],
      ['What is the payback period?', 'With current electricity rates and subsidies, most installations pay for themselves in 3–5 years through bill savings.'],
    ],
  },
  {
    group: 'Performance',
    items: [
      ['Will solar panels work during power cuts?', 'Grid-tied systems shut off during power cuts for safety. If you need power during outages, add a battery backup system.'],
      ['What happens on cloudy days?', 'Panels still generate electricity on cloudy days at reduced efficiency — typically 10–25% of full capacity. They work best in direct sunlight.'],
    ],
  },
  {
    group: 'Maintenance',
    items: [
      ['Do I need to clean my solar panels?', 'Panels are partly self-cleaning, but cleaning 2–4 times a year keeps performance up, especially in dusty areas.'],
      ['How often should the system be maintained?', 'We recommend annual professional maintenance — cleaning, inspection and performance monitoring. Basic cleaning can be done quarterly.'],
      ['What if something goes wrong?', 'We provide 24/7 support and maintenance. Most issues can be resolved remotely, and technicians visit on-site when needed.'],
    ],
  },
]

export const systemSizes = [
  '1 kW – 3 kW (Residential)',
  '3 kW – 10 kW (Large home)',
  '10 kW – 50 kW (Commercial)',
  '50 kW – 100 kW (Small industry)',
  '100 kW+ (Large industry)',
  'Not sure yet',
]

export const nav = [
  { label: 'Solutions', href: '#residential' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Subsidy', href: '#subsidy' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]
