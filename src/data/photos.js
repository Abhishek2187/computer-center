import studentsParty from '../assets/students-party.jpg';
import studentsGroup from '../assets/students-group.jpg';
import classToppers from '../assets/class-toppers-2026.jpg';
import snehaDi from '../assets/sneha-di.jpg';

// Gallery order is left to right. Sneha di's photo is always the last one
// (the extreme right of the gallery row).
export const photos = [
  {
    id: 'party',
    src: studentsParty,
    alt: 'Students celebrating Teacher’s Day together at Computer Center',
    caption: 'Teacher’s Day Celebration',
    tag: 'Community',
    fit: 'cover',
  },
  {
    id: 'group',
    src: studentsGroup,
    alt: 'Batch students posing together with Sneha di',
    caption: 'Batch Bonding',
    tag: 'Classroom',
    fit: 'cover',
  },
  {
    id: 'toppers',
    src: classToppers,
    alt: 'Celebrating the class toppers of 2026 poster',
    caption: 'Class Toppers 2026',
    tag: 'Results',
    fit: 'contain',
  },
  {
    id: 'sneha',
    src: snehaDi,
    alt: 'Sneha di — Debalina Mondal',
    caption: 'Debalina Mondal (Sneha di)',
    tag: 'Mentor',
    fit: 'cover',
    isTeacher: true,
  },
];
