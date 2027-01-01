export const PROJECTS = [
  {
    id: 'smart-gallery',
    index: '01',
    name: 'Smart Gallery',
    status: 'UPCOMING',
    category: 'Upcoming Project',
    isUpcoming: true,
    description:
      'Smart Gallery is an upcoming intelligent photo organization and memory management platform designed to organize photos based on location, date and special events. It aims to provide smart album organization and a unified memories experience.',
    thumbnail: '/assets/aistudio/image_93aaec47.png',
    thumbnailAlt:
      'Smart Gallery interface concept showing photo albums, calendar integration, recent memories, favourites, and storage overview',
    gallery: [
      {
        src: '/assets/aistudio/image_93aaec47.png',
        alt: 'Smart Gallery interface concept showing photo albums, calendar integration, recent memories, favourites, and storage overview',
        caption: 'UI Concept Preview',
      },
    ],
    technologies: ['Planned Web App', 'Smart Albums', 'Location & Date Sorting', 'Memories Experience'],
    githubUrl: null,
    demoUrl: null,
    details:
      'Currently in planning and early concept stage. Designed to bring effortless organization to personal photo collections through event clustering, timeline browsing, and location-aware smart albums.',
  },
  {
    id: 'hospital-management-system',
    index: '02',
    name: 'Hospital Management System',
    status: 'FRONTEND PROJECT',
    category: 'Frontend Development',
    isUpcoming: false,
    description:
      'A hospital management web application (Sanjivani Hospital) designed to provide an organized interface for managing hospital-related information, appointments, blood and X-ray services, and emergency contact access.',
    thumbnail: '/assets/aistudio/image_f9919145.png',
    thumbnailAlt: 'Welcome screen of the Sanjivani Hospital Management System web application',
    gallery: [
      {
        src: '/assets/aistudio/image_f9919145.png',
        alt: 'Welcome screen of the Sanjivani Hospital Management System web application',
        caption: 'Landing Screen',
      },
      {
        src: '/assets/aistudio/image_65fb72cf.png',
        alt: 'Connect with Sanjivani Hospital page featuring navigation for About Us, Appointment, Contact, Feedback, X-Ray, Blood, and emergency ambulance banner',
        caption: 'Services & Emergency',
      },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    githubUrl: null,
    demoUrl: null,
    placeholderNotice:
      'Repository and live demo links are placeholders until the final URLs are published.',
    details:
      'Focused on a structured, readable frontend interface for Sanjivani Hospital with clear navigation across About Us, Appointments, Contact, Feedback, X-Ray, Blood services, and immediate emergency ambulance access.',
  },
  {
    id: 'ngo-awareness-website',
    index: '03',
    name: 'NGO Awareness Website',
    status: 'FRONTEND PROJECT',
    category: 'Frontend Development',
    isUpcoming: false,
    description:
      'A responsive NGO awareness website developed to showcase social initiatives, organizational information, ongoing projects and volunteer opportunities.',
    thumbnail: '/assets/aistudio/image_36dc079c.png',
    thumbnailAlt:
      'InAmigos Foundation NGO awareness website hero page showing community volunteers joining hands and navigation links',
    gallery: [
      {
        src: '/assets/aistudio/image_36dc079c.png',
        alt: 'InAmigos Foundation NGO awareness website hero page showing community volunteers joining hands and navigation links',
        caption: 'Home Page',
      },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    githubUrl: null,
    demoUrl: null,
    placeholderNotice:
      'Repository and live demo links are placeholders until the final URLs are published.',
    details:
      'Built with a user-friendly responsive layout so visitors on desktop, tablet, and mobile can explore social initiatives, ongoing projects, and ways to volunteer.',
  },
  {
    id: 'expense-hub',
    index: '04',
    name: 'ExpenseHub',
    status: 'FULL-STACK PROJECT',
    category: 'Web Application · Personal Finance',
    isUpcoming: false,
    description:
      'A personal expense tracking and reporting web application featuring user authentication, a spending overview dashboard, category breakdowns, and monthly spending charts.',
    thumbnail: '/assets/aistudio/WhatsApp_Image_2026-09-16_at_10.59.24_AM_1a9ca1c2.jpeg',
    thumbnailAlt:
      'ExpenseHub dashboard showing total expenses, current month summary, category breakdown donut chart, and monthly spending bar chart',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-09-16_at_10.59.24_AM_1a9ca1c2.jpeg',
        alt: 'ExpenseHub dashboard showing total expenses, current month summary, category breakdown donut chart, and monthly spending bar chart',
        caption: 'Dashboard & Reports',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-09-16_at_10.56.53_AM_7a8a4b68.jpeg',
        alt: 'ExpenseHub sign-in page for accessing personal expenses',
        caption: 'Sign In',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-09-16_at_10.58.36_AM_718fa952.jpeg',
        alt: 'ExpenseHub account registration form to start tracking expenses',
        caption: 'Create Account',
      },
    ],
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Charts & Auth UI'],
    githubUrl: null,
    demoUrl: null,
    placeholderNotice:
      'Repository and live demo links are placeholders until the final URLs are published.',
    details:
      'Helps users record daily expenses, review all-time and current-month spending totals, inspect category distributions via donut charts, and compare monthly trends with clean sign-in and account registration screens.',
  },
];

export const EXPERIENCES = [
  {
    id: 'inamigos',
    role: 'AI Web Developer Intern',
    organization: 'InAmigos Foundation',
    institution: null,
    duration: 'December 2026 – Present',
    description:
      'Working on website development, website improvement analysis and AI-powered website creation tasks as part of the internship.',
  },
  {
    id: 'csi',
    role: 'Technical Coordinator',
    organization: 'Computer Society of India (CSI)',
    institution: 'GHRCEM Pune',
    duration: 'Student Chapter Role',
    description:
      'Participating in technical club activities, coordinating student initiatives and contributing to technical community activities.',
  },
];

export const EDUCATION = [
  {
    index: '01',
    iconKey: 'degree',
    degree: 'Information Technology Engineering',
    minor: 'Cyber Security',
    currentSemester: '6th Semester',
    cgpa: '9.29',
    institution: 'GHRCEM Pune',
    summary:
      'Undergraduate engineering program combining core software engineering, data structures, databases, and web technologies with applied Cyber Security coursework.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'csi-coordination',
    title: 'CSI Technical Coordination',
    subtitle: 'Computer Society of India · GHRCEM Pune',
    iconKey: 'users',
    description:
      'Coordinating student initiatives, participating in technical club activities, and supporting collaborative campus community efforts.',
  },
  {
    id: 'inamigos-internship',
    title: 'Internship at InAmigos Foundation',
    subtitle: 'AI Web Developer Intern',
    iconKey: 'briefcase',
    description:
      'Contributing to website development, improvement analysis, and AI-powered website creation tasks in an active internship role.',
  },
  {
    id: 'competitions',
    title: 'Technical Competitions & Participation',
    subtitle: 'Problem-Solving Events',
    iconKey: 'trophy',
    description:
      'Participating in technical competitions and student challenges to strengthen teamwork, analytical thinking, and practical coding skills.',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Technical Learning',
    subtitle: 'IT & Cyber Security',
    iconKey: 'book',
    description:
      'Steadily deepening knowledge in modern frontend frameworks, SQL databases, core programming, and cyber security fundamentals.',
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice & Problem-Solving',
    subtitle: 'LeetCode & Core Algorithms',
    iconKey: 'code',
    description:
      'Practicing structured problem-solving regularly through coding exercises to improve algorithmic clarity and implementation confidence.',
  },
];
