import Icon from './Icon';

export default function ArrowButton({ dir = 'right', onClick, label, disabled = false }) {
  return (
    <button className="arrow-btn" onClick={onClick} aria-label={label} disabled={disabled}>
      <Icon name={dir} />
    </button>
  );
}