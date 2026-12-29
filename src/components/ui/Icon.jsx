/* Every icon on the site. Line icons use the text colour. */
export const icons = {
  close: 'M5 5l14 14M19 5L5 19',
  left: 'M19 12H5M11 6l-6 6 6 6',
  right: 'M5 12h14M13 6l6 6-6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  open: 'M14 4h6v6M20 4l-9 9M18 14v5H5V6h5',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M6 3h4l1.5 5L9 10a12 12 0 0 0 5 5l2-2.5 5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
  pin: 'M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  star: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 6.9v.1',
  facebook: 'M15 3h-1.5A4.5 4.5 0 0 0 9 7.5V10H6.5v3.5H9V21M9 13.5h4.5M9 10h5',
  whatsapp: 'M3 21l1.5-4.7A9 9 0 1 1 7.8 19.5zM9.3 7.5c-1 .4-1.5 1.3-1.2 2.5.7 2.7 3 5 5.9 5.9 1.2.3 2.2-.2 2.6-1.2l-2.3-1.5-1 .9c-1.3-.6-2.3-1.6-2.9-2.9l.9-1z',
  play: 'M8 5.5v13l11-6.5z',
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}