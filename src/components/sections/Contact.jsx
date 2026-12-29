import Reveal from '../ui/Reveal';
import Cutout from '../ui/Cutout';
import Icon, { icons } from '../ui/Icon';
import SectionTitle from '../ui/SectionTitle';
import { useContent } from '../../content/ContentContext';

export default function Contact() {
  const profile = useContent('profile');
  const { contact, socials, cutouts, firstName, fullName } = profile;

  /* WhatsApp wants the country code and no first zero: 01712345678 becomes 8801712345678 */
  const digits = (contact.phone || '').replace(/\D/g, '').replace(/^(00)?(880)?0?/, '');
  const links = [...(digits ? [{ label: 'WhatsApp', url: `https://wa.me/880${digits}` }] : []), ...socials];

  const rows = [
    { label: 'Email', icon: 'mail', value: contact.email, href: `mailto:${contact.email}` },
    { label: 'Phone', icon: 'phone', value: contact.phone, href: `tel:${contact.phone}` },
    { label: 'Lives in', icon: 'pin', value: contact.address },
    { label: 'Works in', icon: 'star', value: 'Films, web series, commercial work, modelling, theatre and music' },
  ].filter((r) => r.value);

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__content">
          <SectionTitle title="Contact" />
          <Reveal className="sheet" delay={120}>
            <div className="sheet__head">
              <b>Say hello</b>
              <span>{fullName}</span>
            </div>
            <dl className="sheet__rows">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt><Icon name={r.icon} /><span className="sr-only">{r.label}</span></dt>
                  <dd>{r.href ? <a href={r.href}>{r.value}</a> : r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="sheet__links">
              <a className="sheet__btn sheet__btn--solid" href={`mailto:${contact.email}`} aria-label="Email her"><Icon name="mail" /></a>
              {links.map((s) => (
                <a key={s.label} className="sheet__btn" href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {icons[s.label?.toLowerCase()] ? <Icon name={s.label.toLowerCase()} /> : s.label}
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