const API_KEY = "d23526c97aa878550ab73ea8b98f8c7d"
const BASE_URL = "https://api.themoviedb.org/3"
const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjM1MjZjOTdhYTg3ODU1MGFiNzNlYThiOThmOGM3ZCIsIm5iZiI6MTc2NjU5NjYxNS42ODEsInN1YiI6IjY5NGMyMDA3MGIxNmM5YjlmOTE1NDUyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DfUE4C6r6dJ1-VuCWYQzBa_lP8dKjaVDcwG4Rzzqfco";
export const getMysteryAndThrillerMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=9648,53&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getHorrorMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const fetchTop10MoviesToday = async () => {
    const res = await fetch(`${BASE_URL}/trending/movie/day`, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });
    const data = await res.json();
    const a = data.results.slice(0, 10).map((movie, index) => ({
        id: movie.id,
        poster: movie.poster_path,
        index: index + 1
    }));
    return a
};
export const fetchTop10SeriesToday = async () => {
    const res = await fetch(`${BASE_URL}/trending/tv/day`, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });
    const data = await res.json();
    const a = data.results.slice(0, 10).map((movie, index) => ({
        id: movie.id,
        poster: movie.poster_path,
        index: index + 1
    }));
    return a
};
export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=1`)
    const data = await response.json()
    console.log(data)
    return data.results;
}
const IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const titles = [
    "Stranger Things",
    "Peaky Blinders",
    "Oppenheimer",
    "Inception",
    "Spider-Man: No Way Home",
    "Wednesday",
    "The Matrix Resurrections",
    "John Wick 3",
    "Avatar: The Way of Water",
    "Money Heist"
];

const titlesId = [
    { type: "tv", id: 66732 },
    { type: "tv", id: 60574 },
    { type: "movie", id: 872585 },
    { type: "movie", id: 27205 },
    { type: "movie", id: 634649 },
    { type: "tv", id: 119051 },
    { type: "movie", id: 624860 },
    { type: "movie", id: 458156 },
    { type: "movie", id: 76600 },
    { type: "tv", id: 71446 }
];
export const fetchAllDetails = async () => {
    const requests = titles.map(title =>
        fetch(
            `${BASE_URL}/search/multi?query=${encodeURIComponent(title)}`,
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            }
        ).then(res => res.json())
    );

    const responses = await Promise.all(requests);

    return responses
        .filter(data => data.results?.length)
        .map(data => {
            const item = data.results[0];

            return {
                id: item.id,
                type: item.media_type,
                title: item.title || item.name,
                original_title: item.original_title || item.original_name,
                overview: item.overview,
                backdrop: item.backdrop_path
                    ? IMAGE_BASE + item.backdrop_path
                    : null,
                release_date: item.release_date || item.first_air_date,
                rating: item.vote_average,
            };
        });
};

export const getActionMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getComedyMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getSciFiMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=878&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getAwardWinningMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=vote_average.desc&vote_count.gte=3000&vote_average.gte=8`)
    const data = await response.json()
    return data.results
}
export const getAnimationMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const fetchLogos = async () => {
    return Promise.all(
        titlesId.map(async item => {
            const res = await fetch(
                `${BASE_URL}/${item.type}/${item.id}/images`,
                {
                    headers: {
                        Authorization: `Bearer ${TOKEN}`,
                    },
                }
            );
            const data = await res.json();
            const logo =
                data.logos?.find(l => l.iso_639_1 === "en") ||
                data.logos?.[0] ||
                null;
            return { ...item, logo };
        })
    );
};

export const fetchMovieVideos = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`);
        const data = await response.json();
        return data.results?.find(v => v.type === "Trailer") || data.results?.[0] || null;
    } catch (error) {
        console.error("Error fetching movie videos:", error);
        return null;
    }
};

export const fetchSeriesVideos = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/tv/${id}/videos?api_key=${API_KEY}`);
        const data = await response.json();
        return data.results?.find(v => v.type === "Trailer") || data.results?.[0] || null;
    } catch (error) {
        console.error("Error fetching series videos:", error);
        return null;
    }
};
