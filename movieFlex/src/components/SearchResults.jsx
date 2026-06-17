import { useNavigate } from 'react-router-dom';
import '../all/search.css';

const SearchResults = ({ movieSearch }) => {
    const navigate = useNavigate();
    const type = movieSearch.media_type || 'movie';
    const title = movieSearch.title || movieSearch.name;
    const year = (movieSearch.release_date || movieSearch.first_air_date || "").slice(0, 4);

    if (!movieSearch.poster_path) return null;

    const handleClick = () => {
        navigate(`/${type}/${movieSearch.id}`);
        // Reset scroll position and potentially close search (handled in parent usually, but we navigate away)
    };

    return (
        <div className="search-results-card" onClick={handleClick}>
            <div className="search-img-wrap">
                <img
                    src={`https://image.tmdb.org/t/p/w500${movieSearch.poster_path}`}
                    alt={title}
                />
            </div>
            <div className="search-info">
                <h3>{title}</h3>
                <div className="search-meta">
                    <span className="search-year">{year}</span>
                    <span className="search-type">{type === 'tv' ? 'TV' : 'Movie'}</span>
                </div>
            </div>
        </div>
    );
};

export default SearchResults;