import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import EachBannerProp from "../eachProp/EachBannerProp";
import { PuffLoader } from 'react-spinners';

const API_KEY = "d23526c97aa878550ab73ea8b98f8c7d";

const EachBanner = () => {
    const { id, type } = useParams();
    const [eachMovie, setEachMovie] = useState(null);
    const [cast, setCast] = useState([]);
    const [trailer, setTrailer] = useState(null);
    const [similar, setSimilar] = useState([]);

    useEffect(() => {
        if (!id || !type) return; 
        const loadMovie = async () => {
            try {
                // Fetch Details
                const response = await fetch(`https://api.themoviedb.org/3/${type}/${id}?api_key=${API_KEY}`);
                const data = await response.json();
                setEachMovie(data);

                // Fetch Cast
                const castRes = await fetch(`https://api.themoviedb.org/3/${type}/${id}/credits?api_key=${API_KEY}`);
                const castData = await castRes.json();
                setCast(castData.cast ? castData.cast.slice(0, 15) : []);

                // Fetch Videos (Trailer)
                const vidRes = await fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}`);
                const vidData = await vidRes.json();
                const officialTrailer = vidData.results?.find(vid => vid.type === "Trailer" && vid.site === "YouTube");
                setTrailer(officialTrailer || vidData.results?.[0] || null);

                // Fetch Similar
                const simRes = await fetch(`https://api.themoviedb.org/3/${type}/${id}/similar?api_key=${API_KEY}`);
                const simData = await simRes.json();
                setSimilar(simData.results ? simData.results.slice(0, 10) : []);

            } catch (e) {
                console.log(e.message);
            }
        };
        loadMovie();
        window.scrollTo(0, 0);
    }, [id, type]);

    if (!eachMovie) return (
        <div className="loader-wrapper">
            <PuffLoader color="#00a8e1" size={70} />
        </div>
    ); 

    return (
        <div>
            <EachBannerProp 
                eachItem={eachMovie} 
                cast={cast} 
                trailer={trailer} 
                similar={similar} 
                type={type}
            />
        </div>
    );
};
export default EachBanner;