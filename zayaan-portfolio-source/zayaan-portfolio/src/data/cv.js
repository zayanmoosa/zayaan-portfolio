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
    'I’m building a career in digital marketing, bringing an analyst’s habit of checking the data to every campaign idea. Research, reporting and clear communication are where I add value.',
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
  lead: 'A marketer in the making who checks the numbers',
  leadHighlight: 'before making the call.',
  body: [
    'I’m Zayaan, a BBA Business Analytics student at SRM University, Delhi-NCR, from Malappuram, Kerala. I’m drawn to digital marketing because it’s where creativity meets measurement: every campaign is an idea you can test, track and improve.',
    'I like starting with the audience and the evidence, then turning what I find into a plan a team can act on. Alongside my degree I’ve earned certifications in SEO, Google Ads, Canva design, marketing strategy and data analysis, and I keep building skills in search, social and campaign reporting.',
  ],
  stats: [
    { value: '11', label: 'Certifications, programmes and projects completed' },
    { value: '2', label: 'Research projects, one independent and one group' },
    { value: '130', label: 'Students surveyed for my own research' },
    { value: '7.07', label: 'CGPA out of 10 at SRM University' },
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
  certificate: {
    name: 'Internship Completion Certificate',
    issuer: 'Malabar Natural Foods Pvt Ltd',
    date: 'Aug 2026',
    file: './certificates/mnfs-internship-certificate.jpg',
    preview: './certificates/mnfs-internship-certificate-preview.webp',
    thumb: './certificates/mnfs-internship-certificate-thumb.webp',
    downloadName: 'Zayaan_Moosa_MNFS_Internship_Certificate.jpg',
  },
  // From the industry supervisor's signed evaluation (16 criteria, rated by the Managing Director)
  evaluation: {
    total: 16,
    bands: [
      { key: 'Outstanding', count: 4 },
      { key: 'Exceeded expectations', count: 6 },
      { key: 'Met expectations', count: 6 },
    ],
    outstanding: ['Professional conduct', 'Oral communication', 'Written communication', 'Enthusiasm for the work'],
    exceeded: ['Quality of work', 'Reliability', 'Decision-making', 'Teamwork', 'Performing assignments', 'Asking for guidance'],
  },
  points: [
    'Supported digital marketing campaigns, market research and promotional material for overseas trade inquiries.',
    'Coordinated with the team on follow-ups and timelines to keep campaign tasks on schedule.',
    'Turned export order records into country and product performance reports for the team.',
    'Recommended a digital marketing strategy for weaker markets: B2B marketplaces, retailer outreach and diaspora social media.',
    'Wrote my SRM Summer Internship Project report on export performance and digital marketing strategy, and presented it in a viva-voce.',
  ],
};

export const projects = [
  {
    number: '01',
    title: 'MNFS Export Order Analysis',
    kind: 'Internship project',
    description:
      'A deep-dive into four months of export orders: which markets and buyers drive volume, which products sell, and why demand is uneven.',
    tools: ['Microsoft Excel'],
    scope: [
      'Country-wise market performance',
      'Buyer concentration analysis',
      'Product-wise sales and monthly trends',
      'Business recommendations and KPI framework',
    ],
    findings: [
      'Volume peaked in April at 15,357 cartons and fell to 7,467 by June, showing weak recurring demand outside Australia.',
      'Flagged buyer-concentration risk in Canada and a buyer-labelling data-quality issue for verification.',
      'Used SWOT, Five Whys and fishbone analysis to explain low, inconsistent volumes in the USA, New Zealand and Europe, then built a KPI framework and a three-month recovery forecast.',
    ],
    report: {
      title: 'Analysis of Export Order Performance and Digital Marketing Strategies: A Study at Malabar Natural Foods Pvt Ltd',
      context: 'Summer Internship Project report, BBA Business Analytics, SRM University Delhi-NCR',
      chapters: [
        'Industry and company profile',
        'Review of literature',
        'Research methodology',
        'Data analysis and interpretation',
        'Findings',
        'Conclusion and limitations',
        'Suggestions and digital marketing plan',
      ],
      note: 'The full report contains the company’s confidential buyer data, so I share it on request.',
    },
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
      'SEO',
      'Market Research',
      'Follow-ups & Coordination',
    ],
  },
  {
    group: 'Tools & analytics',
    items: [
      'Microsoft Excel',
      'Google Sheets',
      'Google Ads',
      'Canva',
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

// Certificate files live in public/certificates/. `file` is the original (downloaded and opened),
// `preview` is shown in the on-page viewer and `thumb` on the card. Leave `file` out if you have no copy.
const certFiles = (slug, ext = 'pdf') => ({
  file: `./certificates/${slug}.${ext}`,
  preview: `./certificates/${slug}-preview.webp`,
  thumb: `./certificates/${slug}-thumb.webp`,
});

export const certifications = [
  {
    name: 'SEO Essentials with Semrush',
    detail: 'Keyword research, technical SEO, content optimisation, backlinks and AI search visibility. Valid to Dec 2027.',
    issuer: 'Semrush Academy',
    type: 'Certification',
    date: 'Dec 2026',
    ...certFiles('semrush-seo-essentials'),
    downloadName: 'Zayaan_Moosa_SEO_Essentials_Semrush.pdf',
  },
  {
    name: 'Google Ads for Beginners',
    detail: 'Guided project: setting up and running a Google Ads search campaign',
    issuer: 'Coursera',
    type: 'Project',
    date: 'Dec 2026',
    ...certFiles('coursera-google-ads-beginners'),
    downloadName: 'Zayaan_Moosa_Google_Ads_for_Beginners_Coursera.pdf',
    verify: 'https://coursera.org/verify/N7T6UG4RL8RE',
  },
  {
    name: 'Search Engine Optimization (SEO) with Squarespace',
    detail: 'Guided project: on-page SEO for a website',
    issuer: 'Coursera',
    type: 'Project',
    date: 'Dec 2026',
    ...certFiles('coursera-seo-squarespace'),
    downloadName: 'Zayaan_Moosa_SEO_with_Squarespace_Coursera.pdf',
    verify: 'https://coursera.org/verify/1KCY41J7VPSH',
  },
  {
    name: 'Create and Design Digital Products using Canva',
    detail: 'Guided project: designing digital products in Canva',
    issuer: 'Coursera',
    type: 'Project',
    date: 'Dec 2026',
    ...certFiles('coursera-canva-digital-products'),
    downloadName: 'Zayaan_Moosa_Canva_Digital_Products_Coursera.pdf',
    verify: 'https://coursera.org/verify/I7VHJCT87PZC',
  },
  {
    name: 'Employability Enhancement Programme',
    detail: 'Infosys Springboard Livelihood Phase 2, conducted by Centum Foundation with Infosys Foundation. Scored 90%.',
    issuer: 'Infosys Springboard',
    type: 'Programme',
    date: 'Nov 2026',
    ...certFiles('infosys-employability-enhancement', 'jpg'),
    downloadName: 'Zayaan_Moosa_Infosys_Employability_Enhancement.jpg',
  },
  {
    name: 'Marketing Explorer Job Simulation',
    detail: 'Creative strategy, performance analysis, customer and product marketing, digital marketing',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Feb 2026',
    ...certFiles('forage-marketing-explorer'),
    downloadName: 'Zayaan_Moosa_Marketing_Explorer_Forage.pdf',
  },
  {
    name: 'Commercial Project Manager Job Simulation',
    detail: 'Siemens: project planning, KPI analysis, estimate at completion (EAC) and stakeholder communication',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
    ...certFiles('forage-commercial-project-manager'),
    downloadName: 'Zayaan_Moosa_Commercial_Project_Manager_Forage.pdf',
  },
  {
    name: 'Create Charts and Dashboards using Google Sheets',
    issuer: 'Coursera',
    type: 'Course',
    date: 'Mar 2026',
    ...certFiles('coursera-google-sheets-dashboards'),
    downloadName: 'Zayaan_Moosa_Google_Sheets_Dashboards_Coursera.pdf',
    verify: 'https://coursera.org/verify/A6XQJ5JYDLR8',
  },
  {
    name: 'Introduction to Data Analysis using Microsoft Excel',
    issuer: 'Coursera',
    type: 'Course',
    date: 'Mar 2026',
    ...certFiles('coursera-excel-data-analysis'),
    downloadName: 'Zayaan_Moosa_Excel_Data_Analysis_Coursera.pdf',
    verify: 'https://coursera.org/verify/7SGOXO803R86',
  },
  {
    name: 'Branding & Design Job Simulation',
    detail: 'Brand and authenticity, product design and craft, digital marketing, community building',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
    ...certFiles('forage-branding-design'),
    downloadName: 'Zayaan_Moosa_Branding_Design_Forage.pdf',
  },
  {
    name: 'Merchandising Job Simulation',
    detail: 'On-order log, line sheet, full-price sell-through, competitor analysis',
    issuer: 'Forage',
    type: 'Job simulation',
    date: 'Mar 2026',
    ...certFiles('forage-merchandising'),
    downloadName: 'Zayaan_Moosa_Merchandising_Forage.pdf',
  },
];
