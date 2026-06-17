import HomeBannerSlider from "../home/HomeBannerSlider"
import TopRatedMovies from "../home/TopRatedMovies"
import TopLoveStory from "../home/TopLoveStory"
import Search from "../homeComponents/Search"
import ActionMoviesRow from "../home/ActionMoviesRow"
import ThrillerMoviesRow from "../home/ThrillerMoviesRow"
import DocumentaryRow from "../home/DocumentaryRow"

const Homemovies = ({ searchQuery }) => {
    if (searchQuery.trim() !== "") {
        return (<Search query={searchQuery} />)
    }
    return (
        <div className="div-container">
            <HomeBannerSlider />
            <TopRatedMovies />
            <TopLoveStory />
            <ActionMoviesRow />
            <ThrillerMoviesRow />
            <DocumentaryRow />
        </div>
    )
}
export default Homemovies