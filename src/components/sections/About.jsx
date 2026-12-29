import { useState } from 'react';
import Reveal from '../ui/Reveal';
import Cutout from '../ui/Cutout';
import SectionTitle from '../ui/SectionTitle';
import { responsive } from '../../utils/cld';
import { useContent } from '../../content/ContentContext';

export default function About() {
  const { firstName, fullName, bio, education, cutouts, since } = useContent('profile');
  const [look, setLook] = useState('Actress');

  /* Each look borrows a photo from its own section, so the editor keeps them up to date. */
  const photos = [
    ['Model', useContent('modelling')?.[0]],
    ['Performer', useContent('theatre')?.[2]],
    ['Character', useContent('makeup')?.[0]],
    ['Rapper', useContent('rapper')?.photos?.[1]],
  ].filter(([, photo]) => photo?.src);

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <Reveal className="vanity">
          <div className="mirror">
            <svg className="mirror__bulbs" viewBox="0 0 300 400" aria-hidden="true">
              <path d="M12 392V150a138 138 0 0 1 276 0v242" pathLength="280" />
            </svg>
            <div className="mirror__glass">
              {photos.map(([name, photo]) => (
                <img key={name} {...responsive(photo.src, '(max-width: 900px) 80vw, 30rem')} alt={`${firstName} as ${name.toLowerCase()}`} aria-hidden={look !== name} loading="lazy" className={look === name ? 'is-on' : ''} />
              ))}
            </div>
            <div className={`mirror__her ${look === 'Actress' ? 'is-on' : ''}`} aria-hidden={look !== 'Actress'}>
              <Cutout src={cutouts.mirror} alt={`${firstName} portrait`} glow={false} />
            </div>
          </div>
          <p className="vanity__shelf">{since}</p>
          <div className="vanity__looks" role="group" aria-label="Change her look">
            {['Actress', ...photos.map(([name]) => name)].map((name) => (
              <button key={name} aria-pressed={look === name} onClick={() => setLook(name)}>{name}</button>
            ))}
          </div>
        </Reveal>

        <div>
          <SectionTitle title="About" />
          {bio.map((para, i) => (
            <Reveal as="p" key={i} delay={i * 120} className="about__text">{para}</Reveal>
          ))}
          <Reveal as="p" className="about__text" delay={200}>
            <span className="eyebrow">{education.label}</span>
            <br />
            {education.subject},{' '}
            <a href={education.url} target="_blank" rel="noreferrer" className="gold-text">{education.institute}</a>
          </Reveal>
          <Reveal as="p" className="about__signature" delay={300}>{fullName}</Reveal>
        </div>
      </div>
    </section>
  );
}