import { profile } from '../data/profile';
import { reel } from '../data/reel';
import { categories, extra } from '../data/works';
import { modelling, headshots, albums } from '../data/gallery';
import { makeupLooks } from '../data/makeup';
import { costars, theatre } from '../data/stage';
import { competitions } from '../data/competitions';
import { press } from '../data/press';
import { marquee } from '../data/marquee';
import { rapper } from '../data/rapper';

/*
  Everything the editor can change.
  The site uses these until a saved version exists in Supabase.
*/
export const defaults = {
  profile,
  marquee,
  reel,
  works: { categories, extra },
  headshots,
  modelling,
  albums,
  makeup: makeupLooks,
  theatre,
  costars,
  competitions,
  press,
  rapper,
};