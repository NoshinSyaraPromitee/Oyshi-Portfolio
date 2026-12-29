const make = (cloud) => (path, width = 1400) => `https://res.cloudinary.com/${cloud}/image/upload/f_auto,q_auto,w_${width}/${path}`;

export const cld = make('qovsfjpy');
export const cld2 = make('nwq5sdgj');