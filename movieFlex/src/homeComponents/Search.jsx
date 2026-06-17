import { useState, useEffect } from "react"
import { searchMovies } from "../services/apip"
import '../all/searchMovieCss.css'
import SearchResults from "../components/SearchResults"
const Search = ({ query }) => {
    const [results, setResults] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            if (!query || query.trim() === "") return;
            try {
                const movies = await searchMovies(query);
                console.log("Fetched movies:", movies);
                setResults(movies);
            } catch (error) {
                console.error("Error fetching search results:", error);
            }
        };
        fetchData();
    }, [query]);

    return (
        <div className="results">
            {results.map(item => (
                <SearchResults movieSearch={item} key={item.id} />
            ))}
        </div>
    )
}
export default Search