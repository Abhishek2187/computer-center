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
    alt: 'Students celebrating together',
    caption: 'Student celebration',
    fit: 'cover',
  },
  {
    id: 'group',
    src: studentsGroup,
    alt: 'Group of students',
    caption: 'Our students',
    fit: 'cover',
  },
  {
    id: 'toppers',
    src: classToppers,
    alt: 'Celebrating the class toppers of 2026',
    caption: 'Class toppers 2026',
    fit: 'contain',
  },
  {
    id: 'sneha',
    src: snehaDi,
    alt: 'Sneha di - Debalina Mondal',
    caption: 'Sneha di',
    fit: 'cover',
    isTeacher: true,
  },
];
