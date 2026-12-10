export const educationData = [
  {
    id: 'btech-vlits',
    institution: "Vignan's Lara Institute of Technology and Science",
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Electronics and Communication Engineering',
    period: '2022 – 2026',
    cgpa: '8.0 / 10',
    highlights: [
      'Combined core electronics, embedded IoT systems, and software engineering fundamentals.',
      'Applied Python, Machine Learning, and Full Stack web development across academic and capstone projects.',
      'Coordinated academic activities for 200+ students in the ECE Department.',
    ],
  },
];

export const certificationsData = [
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Simulation',
    issuer: 'Deloitte',
    date: 'March 2026',
    badge: 'Analytics & Insights',
    // Editable credential URL
    verificationUrl: '',
  },
  {
    id: 'cisco-pcap',
    title: 'Programming Essentials in Python (PCAP)',
    issuer: 'Cisco',
    date: 'July 2025',
    badge: 'Python Programming',
    verificationUrl: '',
  },
  {
    id: 'harvard-cs50x',
    title: 'Introduction to Computer Science (CS50x)',
    issuer: 'Harvard University',
    date: 'September 2024',
    badge: 'Computer Science',
    verificationUrl: '',
  },
  {
    id: 'cisco-network-essentials',
    title: 'Network Essentials',
    issuer: 'Cisco',
    date: 'December 2023',
    badge: 'Networking',
    verificationUrl: '',
  },
];

export const achievementsData = [
  {
    id: 'ece-leadership',
    title: 'Honorable Award for Student Leadership',
    metric: '200+ Students',
    metricLabel: 'Coordinated in ECE Department',
    secondaryMetric: '20%',
    secondaryLabel: 'Organizational efficiency improvement (resume-reported)',
    points: [
      'Coordinated academic activities and schedules for 200+ students in the ECE Department.',
      'Received an Honorable Award recognizing leadership, accountability, and team execution.',
      'Served as a central point of contact bridging faculty directives and student cohorts.',
      'Streamlined academic scheduling and coordination workflows, improving organizational efficiency by 20%.',
    ],
  },
];

// Clean editable repository showcase fallback (used if GitHub public API is unavailable or rate-limited)
export const editableGithubRepos = [
  {
    id: 'repo-ai-resume',
    name: 'AI-Resume-Analyzer',
    description:
      'NLP & Machine Learning resume evaluation engine using Flask, PyPDF2, spaCy, TF-IDF, and Cosine Similarity.',
    language: 'Python',
    tags: ['Flask', 'NLP', 'Scikit-learn', 'Pandas'],
    url: '', // Editable: add exact repository URL when public
  },
  {
    id: 'repo-rythumitra',
    name: 'RythuMitra-360',
    description:
      'Responsive Smart Agriculture Management System built with React.js, Bootstrap, and RESTful JSON Server APIs.',
    language: 'JavaScript',
    tags: ['React.js', 'Bootstrap', 'REST API'],
    url: '',
  },
  {
    id: 'repo-cardiac-iot',
    name: 'Cardiac-Risk-Prediction-IoT',
    description:
      'Real-time cardiac health monitoring & classification combining ESP32 sensors (MAX30102, DHT11) with CatBoost ML.',
    language: 'Python',
    tags: ['CatBoost', 'ESP32', 'IoT', 'ML'],
    url: '',
  },
  {
    id: 'repo-ecommerce-sql',
    name: 'Ecommerce-Sales-Customer-Analytics',
    description:
      'MySQL analytical case study covering sales trends, customer segmentation, joins, aggregations, and subqueries.',
    language: 'SQL',
    tags: ['MySQL', 'Data Analytics', 'SQL'],
    url: '',
  },
];
