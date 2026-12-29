import { createContext, useContext, useEffect, useState } from 'react';
import { defaults } from './defaults';

const CACHE = 'oyshi-content';
const online = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

const deepMerge = (base, saved) => {
  if (!isObject(base) || !isObject(saved)) return saved;
  const out = { ...base };
  Object.keys(saved).forEach((k) => {
    out[k] = isObject(base[k]) && isObject(saved[k]) ? deepMerge(base[k], saved[k]) : saved[k];
  });
  return out;
};

/* Older saved videos may still say TVC or OVC: show them all as commercial work. */
const isOldAd = (v) => /^(tvc|ovc|advertisement)s?$/i.test((v || '').trim());
const cleanReel = (items) =>
  items.map((r) => ({
    ...r,
    category: r.category === 'ovc' ? 'ads' : r.category,
    type: isOldAd(r.type) ? 'Commercial Work' : r.type,
    meta: /^((television|online video) commercial|brand film|digital campaign)$/i.test(r.meta || '') ? '' : r.meta,
  }));

/* One saved page merged over its default. The site and the editor both use this. */
export const mergeSaved = (key, saved) => {
  if (saved == null) return defaults[key];
  const merged = deepMerge(defaults[key], saved);
  return key === 'reel' && Array.isArray(merged) ? cleanReel(merged) : merged;
};

const mergeContent = (rows) => {
  const content = { ...defaults };
  rows.forEach(({ key, data }) => {
    if (key in defaults) content[key] = mergeSaved(key, data);
  });
  return content;
};

/* What this visitor saw last time, so a return visit opens at once. Private windows can block storage. */
const remembered = () => {
  try {
    return localStorage.getItem(CACHE);
  } catch {
    return null;
  }
};
const fromCache = () => {
  try {
    return mergeContent(JSON.parse(remembered()));
  } catch {
    return null;
  }
};

const ContentContext = createContext({ content: defaults, ready: true });

export function ContentProvider({ children }) {
  const [cached] = useState(fromCache);
  const [content, setContent] = useState(cached || defaults);
  const [ready, setReady] = useState(!online || Boolean(cached));

  /* Always ask for the newest version too, and swap it in only if it changed. */
  useEffect(() => {
    if (!online) return;
    let alive = true;
    const refresh = async () => {
      const { supabase, TABLE } = await import('../lib/supabase');
      const { data, error } = await supabase.from(TABLE).select('key, data').order('key');
      if (!alive || error || !data) return;
      const text = JSON.stringify(data);
      if (text === remembered()) return;
      setContent(mergeContent(data));
      try {
        localStorage.setItem(CACHE, text);
      } catch {
        /* not remembered */
      }
    };
    refresh()
      .catch((err) => console.warn('Saved content is off:', err.message))
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  return <ContentContext.Provider value={{ content, ready }}>{children}</ContentContext.Provider>;
}

export const useContent = (key) => useContext(ContentContext).content[key];
export const useContentReady = () => useContext(ContentContext).ready;