import Icon from './Icon';

export default function Button({ href, children, icon, variant = 'solid' }) {
  return (
    <a href={href} className={`btn btn--${variant}`}>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
    </a>
  );
}