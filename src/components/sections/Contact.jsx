import Reveal from '../ui/Reveal';
import Cutout from '../ui/Cutout';
import SectionTitle from '../ui/SectionTitle';
import { useContent } from '../../content/ContentContext';

export default function Contact() {
  const profile = useContent('profile');
  const { contact, socials, cutouts, firstName, fullName } = profile;

  const rows = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { label: 'Phone', value: contact.phone, href: `tel:${contact.phone}` },
    { label: 'Based in', value: contact.address },
    { label: 'Available for', value: 'Film, web series, brand films, modelling, stage and music' },
  ].filter((r) => r.value);

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__content">
          <SectionTitle title="Contact" />
          <Reveal className="sheet" delay={120}>
            <div className="sheet__head">
              <b>Call sheet</b>
              <span>{fullName}</span>
            </div>
            <dl className="sheet__rows">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.href ? <a href={r.href}>{r.value}</a> : r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="sheet__links">
              <a className="sheet__btn sheet__btn--solid" href={`mailto:${contact.email}`}>Email her</a>
              {socials.map((s) => (
                <a key={s.label} className="sheet__btn" href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="contact__visual">
          <Cutout src={cutouts.callsheet} alt={`${firstName} contact portrait`} fade />
        </div>
      </div>
    </section>
  );
}