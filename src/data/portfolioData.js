import profilePhoto from '../assets/profile.jpg';
import safeRouteImg from '../assets/projects/safe-route.svg';
import glaucomaMonitorImg from '../assets/projects/glaucoma-monitor.svg';
import complaintBoxImg from '../assets/projects/complaint-box.svg';

/**
 * ============================================================================
 * CENTRALIZED SOCIAL & CONTACT CONFIGURATION
 * ============================================================================
 * Update your GitHub, LinkedIn, Email, and Resume path in this single object.
 * Every social link, profile card, and contact icon across the app reads here.
 */
export const SOCIAL_CONFIG = {
  githubUrl: 'https://github.com/shreevarshini24',
  githubUsername: 'shreevarshini24',
  linkedinUrl: 'https://www.linkedin.com/in/shree-varshini-lakshmanan-7804b1381',
  linkedinHandle: 'shree-varshini-lakshmanan-7804b1381',
  // Replace with your real email address when ready
  email: 'shreevarshini.contact@example.com',
  isEmailPlaceholder: true,
  // Place your PDF in /public and update the path below if you rename it
  resumeUrl: '/Shree_Varshini_Lakshmanan_Resume.pdf',
};

/**
 * ============================================================================
 * PERSONAL INFORMATION
 * ============================================================================
 * Replace `src/assets/profile.jpg` with your own photograph at any time,
 * or point `profileImage` to a different imported image asset.
 */
export const PERSONAL_INFO = {
  name: 'Shree Varshini Lakshmanan',
  shortName: 'Shree Varshini',
  role: 'Computer Science Engineering Student (AI & ML)',
  college: 'Sri Eshwar College of Engineering',
  location: 'Coimbatore, Tamil Nadu, India',
  year: '2nd Year',
  intro:
    'I am a passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy developing web applications, exploring new technologies, and solving real-world problems through coding.',
  animatedRoles: ['AI & ML Student', 'Python Developer', 'Web Developer'],
  profileImage: profilePhoto,
  availabilityStatus: 'Open to Internships & Learning Opportunities',
};

/**
 * ============================================================================
 * ABOUT ME CONTENT
 * ============================================================================
 */
export const ABOUT_DATA = {
  headline: 'Building intelligent software with curiosity and precision.',
  paragraphs: [
    'I am currently a 2nd Year B.E. Computer Science and Engineering (Artificial Intelligence & Machine Learning) student at Sri Eshwar College of Engineering, Coimbatore, Tamil Nadu, India. Building on a strong academic foundation (94% in Higher Secondary and 92% in SSLC), I focus on turning theoretical concepts into practical applications.',
    'My core interests span Artificial Intelligence, Machine Learning, and full-stack Web Development. I have solid programming fundamentals in Python and C, alongside hands-on experience with Java, JavaScript, React.js, and Spring Boot.',
    'Alongside technical problem-solving, I bring strong communication skills and collaborative energy to team projects. My goal is to get placed in a reputed technology company, gain real-world engineering experience, and continuously grow as a software developer.',
  ],
  highlights: [
    {
      label: 'Specialization',
      value: 'AI & Machine Learning',
    },
    {
      label: 'Core Languages',
      value: 'Python, C, Java & JS',
    },
    {
      label: 'Soft Skills',
      value: 'Strong Communication',
    },
    {
      label: 'Career Goal',
      value: 'Software Developer',
    },
  ],
};

/**
 * ============================================================================
 * TECHNICAL SKILLS
 * ============================================================================
 */
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    accent: 'purple',
    skills: [
      { name: 'Python', level: 90, tag: 'AI & Scripting' },
      { name: 'C', level: 85, tag: 'Core Foundations' },
      { name: 'Java', level: 80, tag: 'OOP & Backend' },
      { name: 'JavaScript', level: 85, tag: 'ES6+ & Web' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'Globe',
    accent: 'pink',
    skills: [
      { name: 'HTML', level: 92, tag: 'Semantic Markup' },
      { name: 'CSS', level: 88, tag: 'Responsive & Animations' },
      { name: 'React.js', level: 85, tag: 'Component UI' },
      { name: 'Tailwind CSS', level: 84, tag: 'Utility Styling' },
      { name: 'Node.js', level: 78, tag: 'Runtime' },
      { name: 'Express.js', level: 76, tag: 'REST APIs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    iconName: 'Database',
    accent: 'violet',
    skills: [
      { name: 'MongoDB', level: 78, tag: 'NoSQL Document Store' },
      { name: 'MySQL', level: 82, tag: 'Relational SQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconName: 'Wrench',
    accent: 'magenta',
    skills: [
      { name: 'Git', level: 85, tag: 'Version Control' },
      { name: 'GitHub', level: 88, tag: 'Collaboration' },
      { name: 'VS Code', level: 92, tag: 'Primary IDE' },
      { name: 'Postman', level: 82, tag: 'API Testing' },
    ],
  },
];

/**
 * ============================================================================
 * PROJECTS (EDITABLE CONFIGURATION)
 * ============================================================================
 * Each project card can be updated directly below:
 * - description: Short or detailed summary shown on the card
 * - image: Imported asset from `src/assets/projects/` or an external URL
 * - githubUrl: Link to the project's GitHub repository
 * - liveDemoUrl: Link to the live hosted demo (leave '' for interactive preview)
 */
export const PROJECTS_DATA = [
  {
    id: 'safe-route',
    title: 'Safe Route – Women Safety Application',
    category: 'AI & Personal Safety',
    description:
      'An AI-powered women safety application designed to improve personal safety and provide safer travel assistance.',
    features: [
      'AI-assisted safer route recommendation for daily commutes and unfamiliar areas',
      'Travel assistance focused on proactive personal safety',
      'Clean, accessible interface built for quick action during transit',
    ],
    image: safeRouteImg,
    techStack: ['Artificial Intelligence', 'Python', 'React.js', 'Web Technologies'],
    githubUrl: SOCIAL_CONFIG.githubUrl,
    liveDemoUrl: '',
  },
  {
    id: 'glaucoma-monitoring',
    title: 'Glaucoma Detection / Monitoring',
    category: 'Healthcare & AI Tech',
    description:
      'A technology-based healthcare project focused on glaucoma-related eye monitoring using a non-contact approach.',
    features: [
      'Non-contact approach designed for comfortable, patient-friendly screening',
      'Focused on glaucoma-related eye monitoring and early awareness',
      'Structured data workflow supporting accessible healthcare technology',
    ],
    image: glaucomaMonitorImg,
    techStack: ['Healthcare Tech', 'AI & ML', 'Python', 'Monitoring System'],
    githubUrl: SOCIAL_CONFIG.githubUrl,
    liveDemoUrl: '',
  },
  {
    id: 'complaint-box',
    title: 'ComplaintBox',
    category: 'Full-Stack Java Web App',
    description:
      'A complaint management web application developed using Java and Spring Boot to streamline issue submission, tracking, and resolution.',
    features: [
      'Structured complaint submission with category and priority details',
      'Status lifecycle tracking from submission through review to resolution',
      'RESTful backend services powered by Java & Spring Boot with database persistence',
    ],
    image: complaintBoxImg,
    techStack: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'REST API'],
    githubUrl: SOCIAL_CONFIG.githubUrl,
    liveDemoUrl: '',
  },
];

/**
 * ============================================================================
 * EDUCATION TIMELINE
 * ============================================================================
 */
export const EDUCATION_DATA = [
  {
    id: 'college',
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    period: '2nd Year (Ongoing)',
    score: 'Coimbatore, Tamil Nadu, India',
    highlights: [
      'Specializing in Artificial Intelligence, Machine Learning, and Software Engineering',
      'Building real-world full-stack and AI-driven academic projects',
    ],
    current: true,
  },
  {
    id: 'hsc',
    institution: 'Higher Secondary Education (Class XII)',
    degree: 'Higher Secondary Certificate',
    period: 'Completed',
    score: '94%',
    highlights: [
      'Strong academic performance in Mathematics and Computer Science fundamentals',
    ],
    current: false,
  },
  {
    id: 'sslc',
    institution: 'Secondary School Leaving Certificate (Class X)',
    degree: 'SSLC',
    period: 'Completed',
    score: '92%',
    highlights: [
      'Consistent academic excellence across core science and analytical subjects',
    ],
    current: false,
  },
];

/**
 * ============================================================================
 * ACHIEVEMENTS
 * ============================================================================
 */
export const ACHIEVEMENTS_DATA = [
  {
    id: 'aivora-2k26',
    rank: '1st Place',
    title: "AIVORA'2K26 Future Forge",
    badge: 'Winner',
    category: 'Competition & Innovation',
    description:
      "Secured 1st Place at AIVORA'2K26 Future Forge, demonstrating strong problem-solving, innovative thinking, and clear technical presentation.",
  },
];

/**
 * ============================================================================
 * CONFIGURABLE GITHUB REPOSITORIES
 * ============================================================================
 * Update each `url` below with the exact repository path as you publish them.
 */
export const GITHUB_REPOS = [
  {
    id: 'repo-safe-route',
    name: 'Safe-Route-Women-Safety',
    description:
      'AI-powered women safety application designed to assist with safer travel decisions and personal safety.',
    language: 'Python / React',
    url: `${SOCIAL_CONFIG.githubUrl}`,
  },
  {
    id: 'repo-glaucoma',
    name: 'Glaucoma-NonContact-Monitoring',
    description:
      'Healthcare technology project exploring non-contact glaucoma-related eye monitoring.',
    language: 'Python / AI',
    url: `${SOCIAL_CONFIG.githubUrl}`,
  },
  {
    id: 'repo-complaint-box',
    name: 'ComplaintBox-SpringBoot',
    description:
      'Complaint management web application engineered with Java and Spring Boot.',
    language: 'Java / Spring Boot',
    url: `${SOCIAL_CONFIG.githubUrl}`,
  },
];
