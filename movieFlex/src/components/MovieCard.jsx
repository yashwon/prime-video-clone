import '../all/movie.css'
import { useNavigate } from 'react-router-dom'
import { FiInfo, FiPlus } from 'react-icons/fi';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();
    const isLogged = !!localStorage.getItem('user');

    const handleNavigate = () => {
        navigate(`/${movie.type || 'movie'}/${movie.id}`);
    };

    return (
        <div className="hero-banner">
            <div className="transition-overlay"></div>
            
            <div className="hero-media-container">
                <div
                    className="hero-background"
                    style={{ backgroundImage: `url(${movie.backdrop})` }}
                />
                <div className="hero-vignette"></div>
            </div>

            <div className="hero-overlay">
                <div className="hero-content">
                    <div className="hero-info-section">
                        {movie.logo ? (
                            <img
                                src={`https://image.tmdb.org/t/p/original${movie.logo.file_path}`}
                                className="hero-logo"
                                alt={movie.title}
                            />
                        ) : (
                            <h1 className="hero-title">{movie.title}</h1>
                        )}
                        
                        <div className="hero-meta">
                            <span className="languages">ENGLISH | HINDI</span>
                            <div className="imdb-rating">
                                <span className="imdb-label">IMDb</span>
                                <span className="imdb-score">{movie.rating?.toFixed(1) || '7.5'}</span>
                            </div>
                        </div>

                        <p className="hero-description">
                            {movie.overview}
                        </p>

                        <div className="hero-actions">
                            {isLogged ? (
                                <button className="rent-btn" onClick={handleNavigate} style={{ backgroundColor: '#00a8e1', color: 'white', borderColor: '#00a8e1' }}>
                                    <div className="rent-text">Watch Now</div>
                                </button>
                            ) : (
                                <button className="rent-btn" onClick={handleNavigate}>
                                    <div className="rent-text">Rent movie</div>
                                    <div className="price">HD ₹119</div>
                                </button>
                            )}
                            <button className="icon-btn" title="Add to Watchlist">
                                <FiPlus />
                            </button>
                            <button className="icon-btn" title="More Info" onClick={handleNavigate}>
                                <FiInfo />
                            </button>
                        </div>
                        
                        {!isLogged && (
                            <div className="availability">
                                <span className="lock-icon">🔒</span> Available to rent
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            <div className="hero-rating-badge">U/A 13+</div>
        </div>
    );
};

export default MovieCard;





