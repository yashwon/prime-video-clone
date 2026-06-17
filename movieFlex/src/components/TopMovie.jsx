import '../all/TopSeriesProp.css'

const TopMovie = ({ TopMovieList, rank }) => {
    return (
        <div className="rank-card-container">
            <div className="rank-card">
                <div className="rank-number">{rank}</div>
                <div className="rank-poster-wrapper">
                    <img className='rank-poster'
                        src={`https://image.tmdb.org/t/p/w500${TopMovieList.poster || TopMovieList.poster_path}`}
                        alt={TopMovieList.title}
                    />
                </div>
            </div>
        </div>
    )
}

export default TopMovie
