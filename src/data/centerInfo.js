// All the details of the computer center live here, so the content can be
// updated in one place without touching any component.

export const centerInfo = {
  name: 'Computer Center',
  tagline: 'Learn computers the simple way, one step at a time.',
  about:
    'A friendly computer learning space in Ahiritola, Kolkata, where students build real understanding of computers step by step.',

  teacher: {
    name: 'Debalina Mondal',
    nickname: 'Sneha di',
    role: 'Founder & Computer Teacher',
    philosophy:
      'Every topic is taught from first principles with clear, practical examples so students never rely on rote memorization—whether preparing for Class 11–12 board exams or B.Com computer papers.',
    subjects: [
      {
        title: 'Computer Application',
        detail: 'Class 11 & Class 12',
        description: 'Concept clarity, practical application, and structured board preparation.',
      },
      {
        title: 'Computer-related Subjects',
        detail: 'B.Com',
        description: 'Commerce-aligned IT foundations and everyday practical software mastery.',
      },
    ],
  },

  address: '102, Nimu Goswami Ln, Ahiritola, Beniatola, Kolkata, West Bengal 700005',
  locality: 'Ahiritola, Beniatola · North Kolkata',
  phone: '+91 98041 84626',
  phoneTel: '+919804184626',
  whatsappNumber: '919804184626',

  courses: [
    {
      id: 'class-11-12',
      iconKey: 'monitor',
      title: 'Computer Application',
      level: 'Class 11 – 12',
      badge: 'Higher Secondary',
      description:
        'Lessons that build a clear understanding of computer applications, with theory explained through practical examples.',
      focusAreas: [
        'Core Computer Fundamentals & Architecture',
        'Structured Logic & Problem Solving',
        'Database Concepts & Practical Queries',
        'Web Basics & Office Applications',
        'Written & Practical Exam Readiness',
      ],
      outcome: 'Strong conceptual foundation for school, boards, and higher studies.',
    },
    {
      id: 'bcom',
      iconKey: 'spreadsheet',
      title: 'Computer Subjects for B.Com',
      level: 'B.Com',
      badge: 'Undergraduate Commerce',
      description:
        'Computer-related subjects for commerce students, connecting everyday software skills with their studies.',
      focusAreas: [
        'Business Information & IT Systems',
        'Practical Spreadsheet & Data Handling',
        'Relational Database Fundamentals',
        'Document & Presentation Precision',
        'Semester Exam & Viva Preparation',
      ],
      outcome: 'Practical software confidence tailored directly to B.Com coursework.',
    },
  ],

  learningPillars: [
    {
      iconKey: 'layers',
      title: 'Step-by-Step Clarity',
      description:
        'Difficult ideas are broken into clear, approachable steps so every student keeps pace with confidence.',
    },
    {
      iconKey: 'terminal',
      title: 'Theory Meets Practice',
      description:
        'Classroom concepts are always reinforced with real-world examples and practical demonstrations.',
    },
    {
      iconKey: 'compass',
      title: 'Personal Mentorship',
      description:
        'Direct guidance from Sneha di with focused doubt clearing and supportive batch camaraderie.',
    },
    {
      iconKey: 'award',
      title: 'Proven 2026 Outcomes',
      description:
        'Celebrated batch results with 12 featured toppers scoring 90%+ and a highest score of 98.3%.',
    },
  ],

  faqs: [
    {
      id: 'courses',
      question: 'Which classes and subjects are taught at Computer Center?',
      answer:
        'Classes cover Computer Application for Class 11 & Class 12 students, along with Computer-related subjects for B.Com students.',
    },
    {
      id: 'teaching',
      question: 'Who teaches the classes and what is the teaching style?',
      answer:
        'All batches are personally taught by Debalina Mondal (Sneha di). Lessons connect theory directly with practical examples, focusing on step-by-step understanding rather than rote learning.',
    },
    {
      id: 'location',
      question: 'Where is the center located in Kolkata?',
      answer:
        '102, Nimu Goswami Ln, Ahiritola, Beniatola, Kolkata, West Bengal 700005. You can open exact directions on Google Maps directly from the Visit & Contact section.',
    },
    {
      id: 'inquiry',
      question: 'How can students or parents check batch timings and admissions?',
      answer:
        'Call Sneha di directly at +91 98041 84626 or use the Quick Inquiry builder on this page to send a pre-filled WhatsApp message in one click.',
    },
  ],
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  centerInfo.address
)}`;

export const getMapsEmbedUrl = (satellite = false) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(
    centerInfo.address
  )}&t=${satellite ? 'k' : ''}&z=16&ie=UTF8&iwloc=&output=embed`;

export const creatorPromo = {
  abhishek: {
    name: 'Abhishek',
    role: 'Original Creator',
    tagline: 'Original Computer Center web foundation & codebase.',
    githubUrl: 'https://github.com/Abhishek2187',
    githubHandle: 'Abhishek2187',
    instagramUrl: 'https://www.instagram.com/its__mr___abhishek',
    instagramHandle: '@its__mr___abhishek',
  },
  anubhav: {
    name: 'Anubhav',
    role: 'UI Architect & Promotion',
    tagline: 'Crafted this Liquid Glass UI — want a standout website like this? Let’s build yours.',
    githubUrl: 'https://github.com/Anubhav2321',
    githubHandle: 'Anubhav2321',
    instagramUrl: 'https://www.instagram.com/r.d.x___anubhav',
    instagramHandle: '@r.d.x___anubhav',
  },
};

export const navLinks = [
  { href: '#results', label: 'Toppers' },
  { href: '#courses', label: 'Courses' },
  { href: '#lab', label: 'Live Lab' },
  { href: '#teacher', label: 'Mentor' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];
