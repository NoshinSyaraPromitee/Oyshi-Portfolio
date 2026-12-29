import { image } from '../utils/image';
import { cld, cld2 } from '../utils/cld';

const shootPhoto = (album, n) => image(`shoots/${album}-${n}.jpg`);

export const modelling = [
  { type: 'image', src: cld('v1791988073/lookbook-1.jpg'), title: 'Lookbook', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988074/studio-1.jpg'), title: 'Emerald', label: 'Studio Portfolio' },
  { type: 'image', src: cld('v1791988073/lookbook-2.jpg'), title: 'Soft Ivory', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988074/lookbook-3.jpg'), title: 'Floral Edit', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988075/lookbook-4.jpg'), title: 'Street Ready', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988074/studio-2.jpg'), title: 'Profile', label: 'Studio Portfolio' },
  { type: 'image', src: cld('v1791988074/lookbook-5.jpg'), title: 'Rose Print', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988074/studio-3.jpg'), title: 'Poise', label: 'Studio Portfolio' },
  { type: 'image', src: cld('v1791988074/lookbook-6.jpg'), title: 'Orchid', label: 'Fashion Retail' },
  { type: 'image', src: cld('v1791988075/studio-4.jpg'), title: 'Star Hunt', label: 'Grooming Round' },
];

/* Replace these with your headshot Cloudinary links */
export const headshots = [
  { type: 'image', src: cld('headshot-1.jpg', 1000), title: 'Natural', label: 'Headshot' },
  { type: 'image', src: cld('headshot-2.jpg', 1000), title: 'Commercial', label: 'Headshot' },
  { type: 'image', src: cld('headshot-3.jpg', 1000), title: 'Theatrical', label: 'Headshot' },
  { type: 'image', src: cld('headshot-4.jpg', 1000), title: 'Profile', label: 'Headshot' },
];

const album = (id, label, count, more = []) => ({
  id,
  label,
  photos: [
    ...Array.from({ length: count }, (_, i) => ({ src: shootPhoto(id, i + 1), title: label })),
    ...more.map((file) => ({ src: cld2(file), title: label })),
  ],
});

export const albums = [
  album('redwhite', 'Red and White', 0, [
    'v1798556516/traditional_1.jpg',
    'v1798556516/traditional_2.jpg',
    'v1798556515/traditional_3.jpg',
    'v1798556515/tradtioal_3.jpg',
    'v1798556514/tradtional_4.jpg',
    'v1798556513/traditonal_5.jpg',
    'v1798556513/tradtional_6.jpg',
  ]),
  album('noir', 'Studio Noir', 11),
  album('starhunt', 'Star Hunt Glam', 7),
  album('saree', 'Saree Stories', 5, ['v1798555996/tranditional.jpg']),
  album('white', 'In White', 7),
  album('western', 'White Western', 0, ['v1798555993/whiste_wester_elegant.jpg', 'v1798555994/white_western_fiesce.jpg', 'v1798555995/White_western.jpg']),
  album('denim', 'Stage and Denim', 5),
  album('candid', 'Candid Light', 6),
  album('bts', 'Behind the Scenes', 0, ['v1798556509/shooting_moments.jpg', 'v1798556511/interview.jpg']),
];