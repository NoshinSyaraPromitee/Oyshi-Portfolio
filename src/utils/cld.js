/* c_limit: never blow a small photo up past its own size. f_auto and q_auto send WebP or AVIF. */
const make = (cloud) => (path, width = 1400) => `https://res.cloudinary.com/${cloud}/image/upload/f_auto,q_auto,c_limit,w_${width}/${path}`;

export const cld = make('qovsfjpy');
export const cld2 = make('nwq5sdgj');

/* Props for an <img>: phones download a small photo, big screens a bigger one. Other links stay as they are. */
export const responsive = (src, sizes) => {
  if (!/res\.cloudinary\.com\/.*w_\d+/.test(src || '')) return { src };
  const at = (width) => src.replace(/w_\d+/, `w_${width}`);
  return { srcSet: [400, 800, 1200].map((w) => `${at(w)} ${w}w`).join(', '), sizes, src: at(800) };
};