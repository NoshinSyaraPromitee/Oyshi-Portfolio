const CLD = 'https://res.cloudinary.com/nwq5sdgj/image/upload';
const cld = (file, width = 1400) => `${CLD}/f_auto,q_auto,w_${width}/${file}`;

const photo = (file, title) => ({ type: 'image', src: cld(file), title, label: 'Rapper' });

/*
  video: paste her rap video link (Google Drive, YouTube or Facebook) when it is ready.
  Until then the cover photo shows with a "Video coming soon" tag.
*/
export const rapper = {
  tagline: 'Her rap persona: bandana, headphones and attitude, shot on the streets.',
  video: '',
  cover: cld('v1798555989/rapper_5.jpg', 1600),
  photos: [
    photo('v1798555997/rap_1.jpg', 'Street Portrait'),
    photo('v1798555984/rapper__9.jpg', 'Low Stance'),
    photo('v1798555985/rapper_fullbody.jpg', 'On the Bench'),
    photo('v1798555987/rapper_8.jpg', 'Doorway'),
    photo('v1798555988/rapper_7.jpg', 'Fish Market'),
    photo('v1798555988/rapper__6.jpg', 'At the Gate'),
    photo('v1798555986/rapper_9.jpg', 'Side Eye'),
    photo('v1798555990/rapper_4.jpg', 'Red Pillar'),
    photo('v1798555991/rapper_3.jpg', 'Spotlight'),
    photo('v1798555992/rapper_2.jpg', 'Shades On'),
    photo('v1798555989/rapper_5.jpg', 'In the Alley'),
  ],
};