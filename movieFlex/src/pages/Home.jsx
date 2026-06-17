import BannerSlider from "../homeComponents/BannerSlider"
import MysteryThrillers from "../homeComponents/MysteryThrillers"
import Horror from "../homeComponents/Horror"
import TopMovies from "../homeComponents/TopMovies"
import TopSeries from "../homeComponents/TopSeries"
import Search from "../homeComponents/Search"
import ActionRow from "../homeComponents/ActionRow"
import ComedyRow from "../homeComponents/ComedyRow"
import SciFiRow from "../homeComponents/SciFiRow"
import AwardWinningRow from "../homeComponents/AwardWinningRow"
import AnimationRow from "../homeComponents/AnimationRow"
import { PuffLoader } from 'react-spinners';
import { useState, useEffect } from "react"
import {
    getHorrorMovies,
    getMysteryAndThrillerMovies,
    fetchTop10MoviesToday,
    fetchTop10SeriesToday,
    fetchAllDetails,
    fetchLogos
} from "../services/apip";
const Home = ({ searchQuery }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [banner, setBanner] = useState([]);
    const [logos, setLogos] = useState([]);
    const [mystery, setMystery] = useState([]);
    const [horror, setHorror] = useState([]);
    const [topMovies, setTopMovies] = useState([]);
    const [topSeries, setTopSeries] = useState([]);
    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [
                    bannerData,
                    logoData,
                    mysteryData,
                    horrorData,
                    topMovieData,
                    topSeriesData
                ] = await Promise.all([
                    fetchAllDetails(),
                    fetchLogos(),
                    getMysteryAndThrillerMovies(),
                    getHorrorMovies(),
                    fetchTop10MoviesToday(),
                    fetchTop10SeriesToday()
                ]);

                setBanner(bannerData);
                setLogos(logoData);
                setMystery(mysteryData);
                setHorror(horrorData);
                setTopMovies(topMovieData);
                setTopSeries(topSeriesData);

                setIsLoading(false);
            } catch (err) {
                console.error(err);
            }
        };

        fetchAll();
    }, []);
    if (searchQuery.trim() !== "") {
        return (<Search query={searchQuery} />)
    }
    if (isLoading) {
        return (
            <div className="loader-wrapper">
                <PuffLoader color="#00a8e1" size={70} />
            </div>
        )
    }
    return (
        <div className="div-container">
            <BannerSlider data={banner} logos={logos} />
            <MysteryThrillers data={mystery} />
            <Horror data={horror} />
            <ActionRow />
            <ComedyRow />
            <TopSeries data={topSeries} />
            <TopMovies data={topMovies} />
            <SciFiRow />
            <AwardWinningRow />
            <AnimationRow />

        </div>
    )
}
export default Home