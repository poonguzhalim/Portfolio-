// ✏️ EDIT YOUR CONTENT HERE. Every section of the site reads from this file.
const B = import.meta.env.BASE_URL // keeps image/resume paths working on GitHub Pages sub-folders
export const profile = {
  name: 'Poonguzhali M',
  title: 'APM / Business Analyst Intern Aspirant',
  location: 'Chennai, Tamil Nadu, India',
  email: 'poonguzhali20m@gmail.com',
  github: 'https://github.com/poonguzhalim',
  linkedin: 'https://linkedin.com/in/poonguzhali-m-435499329',
  photo: `${B}images/profile.png`, // add your photo at public/images/profile.png
  resume: import.meta.env.VITE_RESUME || `${B}resume.pdf`, // add your resume at public/resume.pdf
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to enable real form submission.
  formEndpoint: '',
  intro:
    'Motivated final-year B.E. AI & ML student with a passion for Data Analytics, Business Analysis and Full Stack Development.',
  summary:
    'Motivated final-year B.E. Artificial Intelligence and Machine Learning student with CGPA 8.4 and hands-on experience in full-stack development, data analytics and AI/ML projects. Skilled in requirement gathering, user-focused solution design, analytical problem-solving and translating technical concepts into business insights.',
  languages: ['English', 'Tamil'],
  strengths: [
    'Data-Driven Decision Making',
    'Analytical Problem Solving',
    'Stakeholder Communication',
    'Leadership & Team Coordination',
    'Entrepreneurial Mindset',
  ],
}

export const skills = [
  { title: 'Business & Product', icon: 'Briefcase', items: ['Requirement Gathering', 'User Flow Analysis', 'MVP Scoping', 'Competitor Analysis', 'Stakeholder Communication'] },
  { title: 'Data & Analytics', icon: 'BarChart3', items: ['Python', 'Pandas', 'NumPy', 'Data Cleaning', 'EDA', 'Statistical Analysis', 'Data Visualization', 'SQL', 'MySQL', 'Advanced Excel'] },
  { title: 'Programming & Web', icon: 'Code2', items: ['Java', 'C', 'Django', 'HTML5', 'CSS3', 'JavaScript'] },
  { title: 'Tools', icon: 'Wrench', items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Jupyter Notebook'] },
]

// Add real links in `github` / `demo` and the buttons appear automatically.
export const projects = [
  {
    id: 'her-guardian-ai',
    title: 'Her Guardian AI',
    subtitle: "Women's Safety Hackathon Project",
    icon: 'ShieldCheck',
    hue: 268,
    tags: ['AI', 'Hackathon', 'Prototype'],
    summary: "An AI-based women's safety solution built around timely assistance and accessibility.",
    points: [
      "AI-based women's safety solution.",
      'User problem identification and safety-focused workflow.',
      'Accessibility and timely assistance focus.',
      'Team collaboration and prototype development.',
      'Presented the solution to judges.',
    ],
    github: '',
    demo: '',
  },
  {
    id: 'college-pulse',
    title: 'College Pulse',
    subtitle: 'Campus Event Aggregator',
    icon: 'CalendarDays',
    hue: 285,
    ongoing: true,
    tags: ['Django', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    summary: 'A campus event discovery and registration platform with user-focused navigation.',
    points: [
      'Campus event discovery and registration platform.',
      'User-focused navigation and event access.',
      'Ongoing project, still in development.',
    ],
    github: '',
    demo: '',
  },
  {
    id: 'ai-trend-analysis',
    title: 'AI Trend Analysis & Visualization',
    subtitle: 'Data Analysis Project',
    icon: 'LineChart',
    hue: 255,
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    summary: 'Analysis of AI and job-market datasets, presented as visual reports.',
    points: [
      'Analyzed AI and job-market datasets.',
      'Used Python, Pandas and NumPy.',
      'Created visual reports using Matplotlib.',
    ],
    github: '',
    demo: '',
  },
  {
    id: 'mediscan-ai',
    title: 'Mediscan AI',
    subtitle: 'AI-based Medical Image Analysis',
    icon: 'ScanLine',
    hue: 275,
    tags: ['Python', 'CNN', 'Kivy', 'Android'],
    summary: 'A pneumonia image classifier using a trained CNN, packaged as an Android app.',
    points: [
      'Pneumonia image classification using a trained CNN model.',
      'Android application development using Python and Kivy.',
    ],
    github: '',
    demo: '',
  },
]

export const internships = [
  {
    role: 'Full-Stack Developer Intern',
    org: 'ScaleUp Technologies, Chennai',
    points: [
      'Developed web application features using Django, HTML, CSS and JavaScript.',
      'Worked with MySQL database structures and queries.',
      'Converted user requirements into functional feature updates.',
    ],
  },
  {
    role: 'AI & ML Intern',
    org: 'Nirmaan WISE Skill Centre, Chennai',
    points: [
      'Performed data cleaning, preprocessing and exploratory data analysis.',
      'Used Python, Pandas and NumPy.',
      'Analyzed datasets to identify trends and business insights.',
      'Created visualizations using Matplotlib and Jupyter Notebook.',
    ],
  },
]

export const education = {
  degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  school: 'DMI College of Engineering, Chennai',
  cgpa: '8.4',
  graduation: '2027 (expected)',
}

export const leadership = {
  role: 'Technical Club Coordinator',
  org: 'DMI College of Engineering',
  points: [
    'Coordinated technical club activities and student participation.',
    'Organized technical sessions, workshops and student initiatives.',
  ],
}

export const certifications = [
  { name: 'Full Stack Web Development with AI Tools', issuer: 'Edunet Foundation' },
  { name: 'Generative AI', issuer: 'GUVI' },
  { name: 'Antigi Certification', issuer: '' },
  { name: 'MongoDB Skill', issuer: '' },
  { name: 'AMD AI Program', issuer: '' },
  { name: 'Advanced Microcontroller & IoT Training', issuer: 'MSME Technology Centre' },
]

// Drop image files into public/images and list them here. Missing files show a placeholder.
export const gallery = [
  { src: `${B}images/gallery-1.jpg`, caption: 'Gallery photo 1' },
  { src: `${B}images/gallery-2.jpg`, caption: 'Gallery photo 2' },
  { src: `${B}images/gallery-3.jpg`, caption: 'Gallery photo 3' },
  { src: `${B}images/gallery-4.jpg`, caption: 'Gallery photo 4' },
  { src: `${B}images/gallery-5.jpg`, caption: 'Gallery photo 5' },
  { src: `${B}images/gallery-6.jpg`, caption: 'Gallery photo 6' },
]

export const published = import.meta.env.VITE_PUBLISHED === '1' // hides the empty Gallery on the hosted link
export const navItems = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['internships', 'Internships'], ['education', 'Education'], ['leadership', 'Leadership'],
  ['certifications', 'Certifications'], ['gallery', 'Gallery'], ['contact', 'Contact'],
].filter(([id]) => !(published && id === 'gallery'))
