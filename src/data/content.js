import heroImg from '../assets/hero-portrait.jpg';
import profileImg from '../assets/profile.jpg';
import work1 from '../assets/work-01.jpeg';
import work2 from '../assets/work-02.jpeg';
import work3 from '../assets/work-03.jpeg';
import aboutNotes from '../assets/about-notes.jpeg';
import aboutFlowers from '../assets/about-flowers.jpg';
import avatar1 from '../assets/avatar-01.svg';
import gallery1 from '../assets/gallery-01.svg';
import gallery2 from '../assets/gallery-02.svg';
import gallery3 from '../assets/gallery-03.svg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'References', href: '#references' },
  { label: 'Contact', href: '#contact' },
];

export const SECTION_IDS = ['home', 'about', 'work', 'skills', 'references', 'contact'];

export const HERO = {
  eyebrow: "Hello, I'm Tyness",
  titleLines: ['ICT support,', 'operations and', 'data — handled'],
  titleAccent: 'properly.',
  body:
    'Computer Engineering graduate from The Copperbelt University with practical experience in campus ICT support, records management and data handling. Based in Lusaka and open to graduate roles.',
  cta: { label: 'See my experience', href: '#work' },
  image: heroImg,
  alt: 'Tyness sitting in an armchair',
  script: ['Attention to detail', 'Always trustworthy'],
};

export const PROJECTS = [
  {
    slug: 'ict-support-cbu',
    id: '01',
    title: 'ICT Support & Operations',
    category: 'The Copperbelt University — DICT',
    year: 'September 2026',
    org: 'The Copperbelt University — Directorate of ICT',
    role: 'ICT Support & Operations',
    period: 'September 2026',
    stack: ['Hardware deployment', 'Remote desktop', 'LAN troubleshooting', 'Inventory'],
    summary:
      'Provided front-line ICT support across offices, computer labs and teaching rooms, resolving hardware, software and network issues and recording every fix.',
    brief:
      'The Directorate of ICT supports offices, classrooms, computer labs and telepresence suites across the campus. The role involved resolving a constant flow of technical problems and keeping clear records for future support.',
    approach: [
      'Prioritised reported issues by impact, addressing lab-wide outages before problems affecting one user and giving each caller a clear response time.',
      'Installed, configured and deployed desktops, laptops, printers, smartboards and telepresence systems according to ICT standards.',
      'Resolved connectivity and configuration issues in person and through remote desktop, then updated the hardware and software inventory.',
      'Created end-user guides and system documents that staff could follow without further assistance.',
    ],
    outcome: [
      'Remote support tools helped resolve many faults on the first contact and maintained system availability.',
      'Current inventory records gave the directorate reliable information for planning and audits.',
    ],
    metrics: [
      { value: 'Campus-wide', label: 'Coverage' },
      { value: 'Remote', label: 'Fault resolution' },
      { value: 'Documented', label: 'Every fix' },
    ],
    cover: work1,
    gallery: [gallery1, gallery2, gallery3],
  },
  {
    slug: 'helsb-records',
    id: '02',
    title: 'Data Sorting, Entry & Analysis',
    category: 'Higher Education Loans & Scholarships Board',
    year: 'August 2024',
    org: 'Higher Education Loans and Scholarships Board (HELSB)',
    role: 'Data Sorting, Entry & Analysis',
    period: 'August 2024',
    stack: ['Records management', 'Data entry', 'Excel', 'Verification'],
    summary:
      'Sorted application files and entered them accurately into a newly launched online system, where a single incorrect detail could affect an applicant.',
    brief:
      'HELSB was moving paper loan and scholarship applications into a new online system. The work required careful sorting, matching and data entry so that every field matched the original document.',
    approach: [
      'Sorted and grouped paper files before data entry so that each record could be matched with its original document.',
      'Entered data field by field and checked names, dates and numbers against the paper records.',
      'Handled applicant information carefully and protected the confidentiality of every record.',
    ],
    outcome: [
      'Applications were transferred to the online system without losing information.',
      'Built a careful verification habit that was useful in later technical work, where accurate details are equally important.',
    ],
    metrics: [
      { value: 'Paper → digital', label: 'Migration' },
      { value: 'Field by field', label: 'Cross-checked' },
      { value: 'High volume', label: 'Throughput' },
    ],
    cover: work2,
    gallery: [gallery2, gallery3, gallery1],
  },
  {
    slug: 'sfnis',
    id: '03',
    title: 'Smart Foreign National Identification System',
    category: 'Final Year Project — Copperbelt University',
    year: '2026',
    org: 'The Copperbelt University',
    role: 'Sole designer — architecture, database and interface',
    period: 'Final year project, 2026',
    stack: ['System design', 'Database design', 'Biometrics', 'Interface design'],
    summary:
      'Designed a system to reduce illegal immigration by digitising and verifying foreign national identity records during checks.',
    brief:
      'Border checks relied on records that were slow to search and easy to copy or alter. The project explored whether a central biometric and record verification system could make checks faster, more secure and easier for officers to use.',
    approach: [
      'Designed the system architecture, database structure and officer interface for the identification and verification module.',
      'Designed real-time verification using biometric data and centralised records.',
      'Focused the system on three main outcomes: faster checks, less identity fraud and improved border security.',
    ],
    outcome: [
      'Delivered a working concept covering the full process from identity capture to officer decision.',
      'Submitted and defended the project as part of the final year of the Computer Engineering degree.',
    ],
    metrics: [
      { value: 'Real-time', label: 'Verification' },
      { value: 'Biometric', label: 'Identity matching' },
      { value: '3 modules', label: 'Designed end to end' },
    ],
    cover: work3,
    gallery: [gallery3, gallery2, gallery1],
  },
];

export const ABOUT = {
  eyebrow: 'About me',
  title: ['A Computer Engineering graduate', 'who takes care of the details'],
  titleAccent: 'others skip.',
  body:
    'I graduated from The Copperbelt University with practical experience in campus ICT support, records management and data entry at HELSB, as well as a final-year system design for border identity verification. I am seeking a graduate role in ICT support, operations or data where accuracy and reliable service are important.',
  imageA: { src: profileImg, alt: 'Tiness reading a book in a red armchair' },
  imageB: { src: aboutNotes, alt: 'Notebook, pen and dried roses on a desk' },
  cta: { label: 'Get in touch', href: '#contact' },
};

export const EDUCATION = [
  {
    qualification: 'Bachelor’s Degree in Computer Engineering',
    institution: 'The Copperbelt University, Kitwe',
    period: '2022–2026',
  },
  {
    qualification: 'General Certificate of Education (ECZ)',
    institution: 'Katondwe Girls Missionary Boarding Secondary School, Luangwa',
    period: '2017–2019',
  },
];

export const CREDENTIALS = [
  { label: 'ICTAZ — Certificate of Membership', period: '2023–2024' },
  { label: 'Digital Opportunity Trust and Mastercard Foundation — Digital Business Programme', period: '2026' },
  { label: 'Catholic Students Community — Certificate of Contribution for Membership and Leadership', period: '2025' },
];

export const SERVICES = [
  {
    title: 'Technical Support',
    body: 'Identify, resolve and document hardware, software and network faults in offices, laboratories and classrooms.',
    icon: 'device',
  },
  {
    title: 'Networking',
    body: 'Knowledge of LAN, WAN, IPv4, subnetting, DHCP, DNS, VPNs and firewalls, including TCP/IP, UDP, SNMP and HTTPS.',
    icon: 'code',
  },
  {
    title: 'Data & Records',
    body: 'Accurate data entry, sorting and analysis with careful checking, clear records and confidential handling.',
    icon: 'pen',
  },
  {
    title: 'Documentation',
    body: 'Clear end-user guides and inventory records that remain useful after a problem is resolved.',
    icon: 'heart',
  },
];

export const SKILL_TAGS = [
  'Microsoft Excel',
  'Word',
  'PowerPoint',
  'Data entry',
  'Record sorting',
  'TCP/IP',
  'DNS',
  'DHCP',
  'Subnetting',
  'VPNs',
  'Firewalls',
  'Time management',
  'Teamwork',
  'Fast learner',
];

export const TESTIMONIALS = [
  {
    quote:
      'Tiness remains calm when there are many tasks. She prioritises correctly, documents each fix and provides updates without needing reminders.',
    name: 'Prof. Josephat Kalezhi',
    role: 'Dean, School of ICT, Copperbelt University',
    avatar: avatar1,
  },
  {
    quote:
      'Tiness is reliable with equipment and careful with records. She completed deployments correctly and kept the inventory up to date.',
    name: 'Mr. Vincent Mukamba',
    role: 'Senior ICT Operations Officer, Copperbelt University',
    avatar: avatar1,
  },
  {
    quote:
      'Tiness works well in a team and follows instructions without losing important details. I would happily work with her again.',
    name: 'Mrs. Felistus Kalumba Bwalya',
    role: 'Director — ICT, Copperbelt University',
    avatar: avatar1,
  },
];

export const CONTACT = {
  eyebrow: 'Get in touch',
  title: ['Let’s talk about'],
  titleAccent: 'the role.',
  note: 'Open to graduate programmes and roles in ICT support, operations or data. I usually reply within 48 hours.',
  details: [
    { icon: 'mail', label: 'kamwelatiness9@gmail.com', href: 'mailto:kamwelatiness9@gmail.com' },
    { icon: 'pin', label: 'Lusaka, Zambia — open to relocation' },
    { icon: 'clock', label: '+260 978 522 315', href: 'tel:+260978522315' },
  ],
  image: aboutFlowers,
};

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tiness-kamwela' },
  { label: 'Email', href: 'mailto:kamwelatiness9@gmail.com' },
  { label: '+260 978 522 315', href: 'tel:+260978522315' },
];

export const findProject = (slug) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
