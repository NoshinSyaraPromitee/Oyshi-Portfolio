import Icon from './Icon';
import { drive } from '../../utils/drive';
import { fallback } from '../../utils/fallback';

export default function ReelScreen({ item, playing, onPlay }) {
  return (
    <div className="reel-screen">
      {playing ? (
        <iframe
          key={item.id}
          src={drive.preview(item.id)}
          title={item.title}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      ) : (
        <button className="reel-screen__poster" onClick={onPlay} aria-label={`Play ${item.title}`}>
          <img src={drive.thumb(item.id)} alt="" onError={fallback()} />
          <span className="reel-screen__play">
            <Icon name="play" size={26} />
          </span>
        </button>
      )}
    </div>
  );
}