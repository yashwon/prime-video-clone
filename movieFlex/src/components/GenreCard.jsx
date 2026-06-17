import { useNavigate } from 'react-router-dom';
import '../all/GenreCard.css';

const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

const GenreCard = ({ item, mediaType }) => {
    const navigate = useNavigate();
    const type = mediaType || item.media_type || 'movie';
    const title = item.title || item.name || 'Untitled';
    const poster = item.poster_path
        ? `${POSTER_BASE}${item.poster_path}`
        : 'https://via.placeholder.com/300x450/1A242F/AAAAAA?text=No+Image';
    const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';

    const handleClick = () => {
        navigate(`/${type}/${item.id}`);
    };

    return (
        <div className="genre-card" onClick={handleClick}>
            <div className="genre-card-img-wrapper">
                <img
                    className="genre-card-img"
                    src={poster}
                    alt={title}
                    loading="lazy"
                />
                <div className="genre-card-overlay">
                    <div className="genre-card-title">{title}</div>
                    <div className="genre-card-meta">
                        <span className="genre-card-rating">⭐ {rating}</span>
                        <span className="genre-card-type">
                            {type === 'tv' ? 'TV Show' : 'Movie'}
                        </span>
                    </div>
                    <button className="genre-card-watch-btn">
                        ▶ Watch Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GenreCard;
