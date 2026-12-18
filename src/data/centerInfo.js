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
    role: 'Computer Teacher',
    subjects: [
      { title: 'Computer Application', detail: 'Class 11 & Class 12' },
      { title: 'Computer-related subject', detail: 'B.Com' },
    ],
  },

  address: '102, Nimu Goswami Ln, Ahiritola, Beniatola, Kolkata, West Bengal 700005',
  phone: '+91 98041 84626',
  phoneTel: '+919804184626',

  courses: [
    {
      icon: '🖥️',
      title: 'Computer Application',
      level: 'Class 11 - 12',
      description:
        'Lessons that build a clear understanding of computer applications, with theory explained through practical examples.',
    },
    {
      icon: '📊',
      title: 'Computer Subjects for B.Com',
      level: 'B.Com',
      description:
        'Computer-related subjects for commerce students, connecting everyday software skills with their studies.',
    },
  ],
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  centerInfo.address
)}`;

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#courses', label: 'Courses' },
  { href: '#teacher', label: 'Teacher' },
  { href: '#quotes', label: 'Quotes' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

// Floating technology icons. Logos load from the devicon CDN; if the
// request fails (for example offline), the short label is shown instead.
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const floatingIcons = [
  { name: 'Python', label: 'PY', icon: `${DEVICON}/python/python-original.svg`, color: '#facc15', left: 4, top: 14, duration: 9, delay: 0 },
  { name: 'HTML5', label: 'HTML', icon: `${DEVICON}/html5/html5-original.svg`, color: '#fb923c', left: 90, top: 10, duration: 11, delay: 1.2 },
  { name: 'CSS3', label: 'CSS', icon: `${DEVICON}/css3/css3-original.svg`, color: '#38bdf8', left: 10, top: 72, duration: 10, delay: 2.1 },
  { name: 'JavaScript', label: 'JS', icon: `${DEVICON}/javascript/javascript-original.svg`, color: '#fde047', left: 84, top: 64, duration: 12, delay: 0.7 },
  { name: 'SQL (MySQL)', label: 'SQL', icon: `${DEVICON}/mysql/mysql-original.svg`, color: '#60a5fa', left: 46, top: 88, duration: 10.5, delay: 3 },
  { name: 'React', label: 'React', icon: `${DEVICON}/react/react-original.svg`, color: '#67e8f9', left: 94, top: 36, duration: 13, delay: 1.8 },
  { name: 'Java', label: 'Java', icon: `${DEVICON}/java/java-original.svg`, color: '#f87171', left: 2, top: 40, duration: 9.5, delay: 2.6 },
  { name: 'Node.js', label: 'Node', icon: `${DEVICON}/nodejs/nodejs-original.svg`, color: '#4ade80', left: 42, top: 8, duration: 11.5, delay: 0.4 },
  { name: 'Git', label: 'Git', icon: `${DEVICON}/git/git-original.svg`, color: '#fb7185', left: 70, top: 92, duration: 10, delay: 3.4 },
  { name: 'Linux', label: 'Linux', icon: `${DEVICON}/linux/linux-original.svg`, color: '#fbbf24', left: 22, top: 22, duration: 12.5, delay: 1.5 },
];
