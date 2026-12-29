import { cld2 } from '../utils/cld';

export const profile = {
  firstName: 'Sadiya',
  lastName: 'Oyshi',
  fullName: 'Sadiya Tabassum Oyshi',
  since: 'Born for the spotlight',
  tagline: 'Actress, model and theatre artist bringing stage-trained depth to every frame.',
  bio: [
    'Sadiya Tabassum Oyshi is an actress and model whose work spans films, television dramas, YouTube series and brand films. A student of Theatre at Jagannath University, she brings the discipline and presence of the stage to every role she takes on.',
    'Audiences also know her from television reality shows, while her face fronts advertisements, posters, fashion campaigns and editorial photoshoots that celebrate elegance, culture and modern femininity.',
  ],
  education: {
    label: 'Education',
    subject: 'Theatre',
    institute: 'Jagannath University, Dhaka',
    url: 'https://www.facebook.com/Jagannath.University.Dhaka',
  },
  /* The first screen: she changes look every few seconds. */
  looks: [
    { title: 'Stage', src: cld2('v1798562943/cut_stage.png', 1100) },
    { title: 'Saree', src: cld2('v1798562946/cut_twirl.png', 900) },
    { title: 'Drama', src: cld2('v1798564456/cut_western.png', 1000) },
    { title: 'Rap', src: cld2('v1798562944/cut_rapper.png', 900) },
    { title: 'Dance', src: cld2('v1798562946/cut_dance.png', 900) },
  ],
  cutouts: {
    mirror: cld2('v1798562942/cut_saree.png', 900),
    callsheet: cld2('v1798564456/cut_western.png', 1000),
  },
  contact: {
    email: 'sadiyaoyshi1408@gmail.com',
    phone: '015170005006',
    address: 'Koltabazar, Wasa Pump, Puran Dhaka',
  },
  socials: [
    { label: 'Facebook', url: 'https://www.facebook.com/sadiyatabassum.oyshi' },
    { label: 'Instagram', url: 'https://www.instagram.com/sadiyatabassumoyshi/' },
  ],
};

export const navLinks = [
  { id: 'reel', primary: true, label: 'Showreel' },
  { id: 'about', label: 'About' },
  { id: 'headshots', primary: true, label: 'Headshots' },
  { id: 'work', primary: true, label: 'Work' },
  { id: 'rapper', label: 'Rapper' },
  { id: 'modelling', label: 'Modelling' },
  { id: 'shoots', label: 'Photoshoots' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'theatre', label: 'Theatre' },
  { id: 'costars', label: 'Co-stars' },
  { id: 'competition', label: 'Competition' },
  { id: 'press', label: 'Press' },
  { id: 'contact', primary: true, label: 'Contact' },
];