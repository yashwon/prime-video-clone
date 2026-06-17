import '../all/movie.css'
const TvShowBannerProp = ({ TvShowsMovie }) => {
    return (
        <div className="hero-banner">
            <div className="transition-overlay"></div>
            <div
                className="hero-background"
                style={{
                    backgroundImage: `url(${TvShowsMovie.backdrop})`
                }}
            >
                <div className="hero-overlay">
                    <div className="hero-content">
                        {TvShowsMovie.logo ? (
                            <img
                                src={`https://image.tmdb.org/t/p/original${TvShowsMovie.logo.file_path}`}
                                className="hero-logo"
                                alt={TvShowsMovie.title}
                            />
                        ) : (
                            <h1 className="hero-title">{TvShowsMovie.title}</h1>
                        )}
                        <p className="languages">
                            ENGLISH | TELUGU | HINDI| TAMIL
                        </p>

                        <p className="imdb-rating">
                            <span className="imdb-label">IMDb</span>
                            <span className="imdb-score">{TvShowsMovie.rating.toFixed(1)}</span>
                        </p>

                        <p className="overview">{`${TvShowsMovie.overview.slice(0, 150)}...`}</p>
                        <div className="hero-actions">
                            <button className="watch-btn">
                                <span className="play-icon">▶</span>
                                Watch Now
                            </button>
                        </div>


                    </div>
                </div>
            </div>
        </div>

    );
};

export default TvShowBannerProp;


