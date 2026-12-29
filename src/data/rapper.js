import { cld2 } from '../utils/cld';

const photo = (file, title) => ({ type: 'image', src: cld2(file), title, label: 'Rapper' });

/*
  Front of the section: the cover (or the video once it is added) and the first photo.
  Every other photo hangs in the sideways row.
  video: paste her rap video link (Google Drive, YouTube or Facebook) when it is ready.
*/
export const rapper = {
  tagline: 'Her rap era: from the recording booth to the streets.',
  video: '',
  cover: cld2('v1798556512/rapper_studio.jpg', 1600),
  photos: [
    photo('v1798556508/rapper_studio__2.jpg', 'In the Booth'),
    photo('v1798555997/rap_1.jpg', 'Street Portrait'),
    photo('v1798555989/rapper_5.jpg', 'In the Alley'),
    photo('v1798555984/rapper__9.jpg', 'Low Stance'),
    photo('v1798555985/rapper_fullbody.jpg', 'On the Bench'),
    photo('v1798555987/rapper_8.jpg', 'Doorway'),
    photo('v1798555988/rapper_7.jpg', 'Fish Market'),
    photo('v1798555988/rapper__6.jpg', 'At the Gate'),
    photo('v1798555986/rapper_9.jpg', 'Side Eye'),
    photo('v1798555990/rapper_4.jpg', 'Red Pillar'),
    photo('v1798555991/rapper_3.jpg', 'Spotlight'),
    photo('v1798555992/rapper_2.jpg', 'Shades On'),
  ],
};