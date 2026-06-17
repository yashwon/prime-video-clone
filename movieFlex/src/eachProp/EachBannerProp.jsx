import { useState, useRef } from "react";
import Slider from "react-slick";
import Arrow from "../arrows/Arrow";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useFavorites } from "../context/FavoritesContext";
import GenreCard from "../components/GenreCard";
import "../all/DetailPage.css";

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const PROFILE_BASE = "https://image.tmdb.org/t/p/w185";

const EachBannerProp = ({ eachItem, cast, trailer, similar, type }) => {
    const [showTrailer, setShowTrailer] = useState(false);
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const isFav = isFavorite(eachItem.id, type);

    const castSliderRef = useRef(null);
    const similarSliderRef = useRef(null);

    const castSettings = {
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 4,
        infinite: false,
        arrows: false,
        responsive: [
            { breakpoint: 1400, settings: { slidesToShow: 6, slidesToScroll: 3 } },
            { breakpoint: 1100, settings: { slidesToShow: 4, slidesToScroll: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 3, slidesToScroll: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        ]
    };

    const similarSettings = {
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 3,
        infinite: false,
        arrows: false,
        responsive: [
            { breakpoint: 1400, settings: { slidesToShow: 5, slidesToScroll: 3 } },
            { breakpoint: 1100, settings: { slidesToShow: 4, slidesToScroll: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 3, slidesToScroll: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        ]
    };

    const title = eachItem.title || eachItem.name || eachItem.original_title;
    const runtime = eachItem.runtime || (eachItem.episode_run_time && eachItem.episode_run_time[0]);
    const year = (eachItem.release_date || eachItem.first_air_date || "").slice(0, 4);

    const handleFavClick = () => {
        if (isFav) {
            removeFavorite(eachItem.id, type);
        } else {
            addFavorite({
                id: eachItem.id,
                type: type,
                title: title,
                poster_path: eachItem.poster_path,
                vote_average: eachItem.vote_average
            });
        }
    };

    return (
        <div className="detail-container">
            {/* Hero Backdrop */}
            <div 
                className="detail-hero"
                style={{ backgroundImage: `url(${IMAGE_BASE}${eachItem.backdrop_path})` }}
            >
                <div className="detail-overlay">
                    <div className="detail-content">
                        <h1 className="detail-title">{title}</h1>
                        
                        <div className="detail-meta-row">
                            <span className="detail-rating-badge">X-Ray</span>
                            <span className="detail-rating-badge">HDR</span>
                            <span className="detail-imdb">⭐ {(eachItem.vote_average || 0).toFixed(1)}</span>
                            <span>{year}</span>
                            {runtime && <span>{Math.floor(runtime / 60)} h {runtime % 60} min</span>}
                        </div>

                        <p className="detail-overview">{eachItem.overview}</p>

                        {eachItem.genres && (
                            <div className="detail-genres">
                                {eachItem.genres.map(g => (
                                    <span key={g.id} className="detail-genre-tag">{g.name}</span>
                                ))}
                            </div>
                        )}

                        <div className="detail-actions">
                            <button className="detail-play-btn">
                                <span>▶</span> Watch Now
                            </button>
                            {trailer && (
                                <button className="detail-icon-btn" onClick={() => setShowTrailer(true)} title="Watch Trailer">
                                    🎞️
                                </button>
                            )}
                            <button 
                                className={`detail-icon-btn ${isFav ? 'active' : ''}`} 
                                onClick={handleFavClick}
                                title={isFav ? "Remove from List" : "Add to List"}
                            >
                                {isFav ? "✓" : "＋"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cast Section */}
            {cast && cast.length > 0 && (
                <div className="cast-section">
                    <h2 className="cast-title">Cast</h2>
                    <div className="slider-wrapper">
                        <Arrow direction="left" onClick={() => castSliderRef.current.slickPrev()} />
                        <Arrow direction="right" onClick={() => castSliderRef.current.slickNext()} />
                        <Slider ref={castSliderRef} {...castSettings}>
                            {cast.map(actor => (
                                <div key={actor.id} className="cast-card-wrapper">
                                    <div className="cast-card">
                                        <img 
                                            src={actor.profile_path ? `${PROFILE_BASE}${actor.profile_path}` : "https://via.placeholder.com/185x278/1A242F/AAAAAA?text=No+Photo"} 
                                            alt={actor.name} 
                                            className="cast-img"
                                        />
                                        <div className="cast-info">
                                            <div className="cast-name">{actor.name}</div>
                                            <div className="cast-role">{actor.character}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            )}

            {/* Similar Section */}
            {similar && similar.length > 0 && (
                <div className="prime-row" style={{ marginTop: '20px' }}>
                    <div className="prime-row-header">
                        <h2 className="prime-row-title">Customers who watched this also watched</h2>
                    </div>
                    <div className="slider-wrapper">
                        <Arrow direction="left" onClick={() => similarSliderRef.current.slickPrev()} />
                        <Arrow direction="right" onClick={() => similarSliderRef.current.slickNext()} />
                        <Slider ref={similarSliderRef} {...similarSettings}>
                            {similar.map(item => (
                                <div key={item.id} className="similar-card-wrapper">
                                    <GenreCard item={item} mediaType={type} />
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            )}

            {/* Trailer Modal */}
            {showTrailer && trailer && (
                <div className="trailer-modal-overlay" onClick={() => setShowTrailer(false)}>
                    <div className="trailer-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-trailer-btn" onClick={() => setShowTrailer(false)}>✖</button>
                        <iframe 
                            className="trailer-iframe"
                            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`} 
                            title="Trailer"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EachBannerProp;
