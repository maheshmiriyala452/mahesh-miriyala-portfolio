export const projectsData = [
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    subtitle: 'NLP-Driven Candidate & ATS Evaluation Platform',
    category: 'AI / Full Stack',
    featured: true,
    visualTheme: 'cyan',
    description:
      'An AI-powered resume evaluation application that extracts structured candidate information from PDF resumes and scores compatibility against target job descriptions.',
    longDescription:
      'Designed to eliminate manual resume triage bottlenecks, AI Resume Analyzer ingests PDF resumes via PyPDF2, extracts key entities and skill signals using spaCy NLP pipelines, vectorizes content with TF-IDF, and computes cosine similarity against job descriptions to produce actionable ATS compatibility reports.',
    techStack: ['Python', 'Flask', 'NLP', 'Machine Learning', 'PyPDF2', 'spaCy', 'Pandas'],
    features: [
      'Automated PDF resume parsing and structured text extraction',
      'NLP-based information extraction and skill entity recognition',
      'TF-IDF vectorization and Cosine Similarity matching engine',
      'ATS compatibility scoring and missing keyword matching',
      'Automated structured evaluation reports per candidate',
    ],
    results: [
      { metric: '88%', label: 'Matching accuracy' },
      { metric: '70%', label: 'Manual screening time reduced' },
      { metric: '< 2s', label: 'Processing time per document' },
    ],
    // Editable links — leave empty string '' until exact repo/demo URLs are ready
    githubUrl: '',
    liveUrl: '',
    isOptionalShowcase: false,
  },
  {
    id: 'rythumitra-360',
    title: 'RythuMitra 360',
    subtitle: 'Smart Agriculture Management System',
    category: 'Frontend / Web App',
    featured: true,
    visualTheme: 'blue',
    description:
      'A responsive smart agriculture management web application built to streamline farm operations, crop tracking, and structured agricultural records.',
    longDescription:
      'Built with modular React.js components and Bootstrap styling, RythuMitra 360 provides farmers and agri-coordinators an accessible, responsive dashboard backed by RESTful JSON Server endpoints for real-time record creation, updates, validation, and lifecycle tracking.',
    techStack: ['React.js', 'Bootstrap', 'JSON Server', 'REST APIs', 'JavaScript'],
    features: [
      'Responsive multi-device dashboard architecture',
      'Full CRUD operations backed by REST API integration',
      'Client-side form validation for reliable data entry',
      'Reusable UI components for modular scalability',
      'Structured agricultural and farm inventory management',
    ],
    results: [
      { metric: 'CRUD', label: 'Full REST lifecycle workflow' },
      { metric: 'Responsive', label: 'Mobile & desktop dashboard' },
    ],
    githubUrl: '',
    liveUrl: '',
    isOptionalShowcase: false,
  },
  {
    id: 'cardiac-risk-prediction',
    title: 'Intelligent Real-Time Cardiac Risk Prediction',
    subtitle: 'IoT Telemetry & CatBoost Machine Learning System',
    category: 'IoT & Machine Learning',
    featured: true,
    visualTheme: 'violet',
    description:
      'An intelligent health-monitoring and cardiac risk prediction system combining real-time ESP32 IoT sensor telemetry with CatBoost machine learning classification.',
    longDescription:
      'Bridging embedded ECE hardware with predictive analytics, this system captures continuous heart-rate and pulse oximetry signals from MAX30102 alongside ambient temperature and humidity via DHT11 on an ESP32 microcontroller, feeding live readings into a CatBoost classifier to categorize cardiac status into Normal, Warning, and Critical tiers.',
    techStack: ['Python', 'Machine Learning', 'CatBoost', 'IoT', 'ESP32', 'MAX30102', 'DHT11'],
    features: [
      'Real-time physiological and environmental sensor data collection',
      'ESP32 microcontroller integration with MAX30102 & DHT11',
      'Continuous heart-rate and ambient telemetry pipeline',
      'CatBoost gradient boosting inference model',
      'Three-tier risk classification: Normal, Warning, and Critical',
    ],
    results: [
      { metric: '3-Tier', label: 'Normal / Warning / Critical alerts' },
      { metric: 'Real-Time', label: 'Live ESP32 sensor pipeline' },
    ],
    githubUrl: '',
    liveUrl: '',
    isOptionalShowcase: false,
  },
  {
    id: 'ecommerce-sales-analytics',
    title: 'E-Commerce Sales & Customer Analytics',
    subtitle: 'Relational SQL Business Intelligence Case Study',
    category: 'Data Analytics / SQL',
    featured: false,
    visualTheme: 'cyan',
    description:
      'An SQL-driven analytical project examining e-commerce transaction histories, revenue trajectories, and customer purchasing behavior.',
    longDescription:
      'Structured around multi-table relational datasets in MySQL, this analytical suite uncovers high-value customer segments, seasonal revenue drivers, and product performance patterns using multi-table joins, window/aggregate computations, and nested subqueries.',
    techStack: ['MySQL', 'SQL', 'Data Analytics', 'Relational Modeling'],
    features: [
      'Comprehensive revenue and order-volume trend analysis',
      'Customer segmentation and cohort purchasing behavior',
      'Complex multi-table SQL joins and aggregations',
      'Nested subqueries for high-value product identification',
      'Actionable business insights for retention strategy',
    ],
    results: [
      { metric: 'SQL', label: 'Joins, aggregations & subqueries' },
      { metric: 'BI Insights', label: 'Revenue & customer segmentation' },
    ],
    githubUrl: '',
    liveUrl: '',
    isOptionalShowcase: false,
  },
  {
    id: 'notegenius-ai',
    title: 'NoteGenius AI',
    subtitle: 'Offline-First Mobile Notes & Reminder App',
    category: 'Personal Mobile Project',
    featured: false,
    visualTheme: 'violet',
    description:
      'An offline-first note-taking and reminder application featuring local SQLite persistence and integrated calendar scheduling.',
    longDescription:
      'Developed as an independent mobile project using React Native / Expo, NoteGenius AI prioritizes instant local responsiveness through an offline-first SQLite database architecture paired with structured reminders and calendar organization.',
    techStack: ['React Native / Expo', 'SQLite', 'JavaScript'],
    features: [
      'Fast note creation, editing, and categorization',
      'Integrated reminder scheduling and management',
      'Local SQLite relational persistence',
      'Offline-first architecture with zero network dependency',
      'Interactive calendar view for scheduled items',
    ],
    results: [
      { metric: 'Offline', label: 'Local-first SQLite storage' },
      { metric: 'Project', label: 'Personal mobile showcase' },
    ],
    githubUrl: '',
    liveUrl: '',
    isOptionalShowcase: true,
    showcaseNote: 'Personal / academic mobile project showcase (optional & editable).',
  },
];
