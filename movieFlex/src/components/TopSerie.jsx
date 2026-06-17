import '../all/TopSeriesProp.css'

const TopSerie = ({ TopTvList, rank }) => {
    return (
        <div className="rank-card-container">
            <div className="rank-card">
                <div className="rank-number">{rank}</div>
                <div className="rank-poster-wrapper">
                    <img className='rank-poster'
                        src={`https://image.tmdb.org/t/p/w500${TopTvList.poster || TopTvList.poster_path}`}
                        alt={TopTvList.title || TopTvList.name}
                    />
                </div>
            </div>
        </div>
    )
}

export default TopSerie
