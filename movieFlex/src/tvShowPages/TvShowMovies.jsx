
import TvShowBanner from "../tvShows/TvShowBanner"
import TopRatedTvShows from "../tvShows/topRatedTvShows"
import Search from "../homeComponents/Search"
import DramaSeriesRow from "../tvShows/DramaSeriesRow"
import CrimeSeriesRow from "../tvShows/CrimeSeriesRow"
import SciFiSeriesRow from "../tvShows/SciFiSeriesRow"
import AnimeSeriesRow from "../tvShows/AnimeSeriesRow"

const TvShowMovies = ({ searchQuery }) => {
    if (searchQuery.trim() !== "") {
        return (<Search query={searchQuery} />)
    }
    return (
        <div className="div-container">
            <TvShowBanner />
            <TopRatedTvShows />
            <DramaSeriesRow />
            <CrimeSeriesRow />
            <SciFiSeriesRow />
            <AnimeSeriesRow />
        </div>
    )
}
export default TvShowMovies