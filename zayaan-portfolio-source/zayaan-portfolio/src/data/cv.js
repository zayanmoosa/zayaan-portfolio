// Every fact on the site comes from this file, and every fact in this file
// comes from Zayaan's CV (Zayaan_Moosa_updated_cv.pdf). Edit here, not in components.

export const CV_FILE = './Zayaan_Moosa_KT_CV.pdf';

export const person = {
  name: 'Zayaan Moosa K.T.',
  title: 'BBA Business Analytics Student',
  email: 'zayaanmoosakt@gmail.com',
  phone: '+91 97464 07100',
  phoneHref: 'tel:+919746407100',
  location: 'Malappuram, Kerala, India',
  linkedin: 'linkedin.com/in/zayaan-moosa-ba910b359',
  linkedinHref: 'https://www.linkedin.com/in/zayaan-moosa-ba910b359',
  languages: ['English', 'Malayalam'],
  intro:
    'I study Business Analytics at SRM University and spent my internship at Malabar Natural Foods turning export order data into reports, KPI dashboards and market recommendations, using Excel and Google Sheets. Available to join immediately.',
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  lead: 'A business analytics student who starts with the numbers and finishes with a plan.',
  body: [
    'I am pursuing a BBA in Business Analytics at SRM University, Delhi-NCR. My hands-on experience comes from a marketing internship at Malabar Natural Foods Pvt Ltd, where I worked on client-facing marketing coordination, campaign support, market research and reporting.',
    'There I analysed export orders across international markets and buyer accounts, then turned what I found into clear reports, presentations and a KPI dashboard proposal. I have a keen interest in digital marketing and advertising operations.',
  ],
  stats: [
    { value: '7', label: 'Verified certifications and programmes' },
    { value: '17', label: 'Research papers reviewed for a group project' },
    { value: '15', label: 'Page internship report, presented in a viva-voce' },
    { value: '7.07', label: 'CGPA out of 10, BBA Business Analytics' },
  ],
};

export const experience = {
  role: 'Marketing Executive Intern',
  roleNote: 'Summer Intern – Marketing Executive',
  company: 'Malabar Natural Foods Pvt Ltd',
  place: 'Kerala',
  programme: 'KINFRA Internship Programme',
  dates: 'July 2026 – August 2026',
  figures: [
    { value: '44,931', label: 'Export cartons analysed' },
    { value: '6', label: 'International markets' },
    { value: '13', label: 'Buyer accounts' },
  ],
  anchor: { market: 'Australia', share: 47.7 },
  points: [
    'Supported digital marketing campaigns, market research and promotional material for overseas trade inquiries, coordinating with the team to keep tasks on schedule.',
    'Analysed 44,931 cartons of export orders across 6 international markets and 13 buyer accounts to report country and product performance.',
    'Identified Australia as the anchor market (47.7% of volume) and flagged buyer-concentration risk in Canada, plus a buyer-labelling data-quality issue for verification.',
    'Applied SWOT, Five Whys and fishbone root-cause analysis to explain low, inconsistent order volumes in the USA, New Zealand and Europe.',
    'Recommended a digital marketing strategy (B2B marketplaces, retailer outreach, diaspora social media), a monthly KPI dashboard and a three-month sales forecast.',
    'Authored a 15-page internship report and presented findings in an internal viva-voce.',
  ],
};

export const projects = [
  {
    number: '01',
    title: 'MNFS Export Order Analysis',
    kind: 'Internship project',
    description:
      'Four months of country-wise export orders consolidated in Excel and analysed for market share, buyer concentration, product-wise sales and monthly trends.',
    tools: ['Microsoft Excel'],
    scope: [
      'Country-wise market performance',
      'Buyer concentration analysis',
      'Product-wise sales and monthly trends',
      'Business recommendations and KPI framework',
    ],
    findings: [
      'Order volume peaked in April at 15,357 cartons and fell to 7,467 by June, showing weak recurring demand outside Australia.',
      'Built an action plan, a KPI framework and an illustrative recovery forecast to grow the weaker markets.',
    ],
    chart: {
      caption: 'Monthly export volume, cartons',
      note: 'June volume was less than half of the April peak.',
      bars: [
        { label: 'April (peak)', value: 15357 },
        { label: 'June', value: 7467 },
      ],
    },
  },
  {
    number: '02',
    title: 'Bridging the Industry–Academia Gap',
    kind: 'Research project',
    description:
      'A survey-based study assessing corporate job readiness among management students: their confidence in professional skills, their biggest skill gaps, and how internships and live projects shape readiness.',
    tools: ['Google Forms'],
    scope: [
      'Survey of 130 management students (BBA, B.Com, MBA and others)',
      'Confidence in six professional skill areas',
      'Major skill gaps and preferred employability initiatives',
      'Readiness compared by internship and live-project experience',
    ],
    findings: [
      'Communication was the most commonly identified skill gap, chosen by 42.3% of respondents.',
      '81.5% rated internships and live projects as useful, and students with completed internships reported higher readiness (3.97 vs 3.34 out of 5).',
    ],
    chart: {
      caption: 'Self-reported job readiness, mean score out of 5',
      note: 'Students who had completed an internship felt more ready for corporate work.',
      max: 5,
      format: (v) => v.toFixed(2),
      bars: [
        { label: 'Completed an internship', value: 3.97 },
        { label: 'No internship yet', value: 3.34 },
      ],
    },
  },
  {
    number: '03',
    title: 'Sudden Price Surge in Gold and Silver',
    kind: 'Group research project',
    description:
      'A group research project on gold and silver price movements, built on a review of 17 research papers and a methodology for analysing market trends and volatility.',
    tools: ['Microsoft Excel'],
    scope: [
      'Literature review of 17 research papers',
      'Gold as a safe haven and volatility spillovers',
      'Silver price dynamics and the Indian commodity market',
      'Trend, event-study and volatility methodology',
    ],
    findings: [
      'Identified research gaps in India-specific silver demand, investor behaviour and the MCX/NCDEX framework.',
      'Co-designed the methodology: trend analysis, event study, volatility comparison and descriptive statistics on April 2024 – March 2025 data.',
    ],
    chart: null,
    bigFigure: { value: '17', label: 'Research papers reviewed' },
    methods: ['Trend analysis', 'Event study', 'Volatility comparison', 'Descriptive statistics'],
    period: 'Apr 2024 – Mar 2025 data',
  },
];

export const skills = [
  {
    group: 'Client & campaign skills',
    items: [
      'Client Communication',
      'Campaign Monitoring & Reporting',
      'Digital Marketing',
      'SEM',
      'Market Research',
      'Follow-ups & Coordination',
    ],
  },
  {
    group: 'Tools & analytics',
    items: [
      'Microsoft Excel',
      'Google Sheets',
      'MS Word',
      'PowerPoint',
      'Data Analysis',
      'Data Visualization',
      'Dashboards',
      'KPI Design',
    ],
  },
  {
    group: 'Soft skills',
    items: ['Leadership', 'Effective Communication', 'Time Management', 'Multitasking', 'Teamwork'],
  },
];

export const education = [
  {
    school: 'SRM University, Delhi-NCR, Sonepat',
    course: 'Bachelor of Business Administration (BBA) – Business Analytics',
    dates: '2024 – 2027',
    result: 'CGPA 7.07 / 10',
    current: true,
  },
  {
    school: 'Oriental Higher Secondary School',
    course: 'Higher Secondary Education (HSC) – Computer Commerce',
    dates: '2022 – 2024',
    result: '70%',
  },
  {
    school: "St. Paul's EMHS",
    course: 'Secondary Education (Class X)',
    dates: 'Completed 2022',
    result: '75%',
  },
];

export const certifications = [
  {
    name: 'Employability Enhancement Programme',
    detail: 'Infosys Springboard Livelihood Phase 2, conducted by Centum Foundation with Infosys Foundation. Scored 90%.',
    issuer: 'Infosys Springboard',
    type: 'Programme',
    date: 'Nov 2026',
  },
  {
    name: 'Marketing Explorer Job Simulation',
    detail: 'Creative strategy, performance analysis, digital marketing',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Feb 2026',
  },
  {
    name: 'Create Charts and Dashboards using Google Sheets',
    issuer: 'Coursera',
    type: 'Course',
    date: 'Mar 2026',
  },
  {
    name: 'Introduction to Data Analysis using Microsoft Excel',
    issuer: 'Coursera',
    type: 'Course',
    date: 'Mar 2026',
  },
  {
    name: 'Commercial Project Manager Job Simulation',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
  },
  {
    name: 'Branding & Design Job Simulation',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
  },
  {
    name: 'Merchandising Job Simulation',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
  },
];
