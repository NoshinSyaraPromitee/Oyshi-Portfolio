import Reveal from '../ui/Reveal';
import { acts } from '../../data/acts';
import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';
import { useContent } from '../../content/ContentContext';

export default function Acts() {
  const images = {
    screen: useContent('works')?.extra?.movies?.[0]?.image,
    stage: useContent('theatre')?.[1]?.src,
    studio: useContent('albums')?.[0]?.photos?.[3]?.src,
    rap: useContent('rapper')?.cover,
  };

  return (
    <section className="acts" id="acts">
      <div className="container">
        <Reveal as="p" className="acts__kicker">What she does</Reveal>
        <div className="acts__grid">
          {acts.map((a, i) => (
            <Reveal key={a.id} delay={i * 90}>
              <a href={a.href} className="act">
                <img {...responsive(images[a.id], '(max-width: 900px) 50vw, 25vw')} alt="" loading="lazy" onError={fallback()} />
                <span className="act__text">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}