import { useState } from 'react'
import '../all/MysteryProp.css'

const MysteryThriller = (props) => {
    const [showDetails, setShowDetails] = useState(false)

    const { Mythmovie } = props
    const { poster_path, backdrop_path, title, vote_average, overview } = Mythmovie

    return (
        <div
            className="div"
            onMouseEnter={() => setShowDetails(true)}
            onMouseLeave={() => setShowDetails(false)}
        >
            {showDetails ? (
                <div className="details">
                    <img
                        className="img"
                        src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
                        alt={title}
                    />
                    <h4>{title}</h4>
                    <p>⭐ {vote_average}</p>
                    <p>{overview.slice(0, 60)}...</p>
                </div>
            ) : (
                <img
                    className="img"
                    src={`https://image.tmdb.org/t/p/original${poster_path}`}
                    alt={title}
                />
            )}
        </div>
    )
}

export default MysteryThriller
