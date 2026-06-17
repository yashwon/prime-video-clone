const API_KEY = "d23526c97aa878550ab73ea8b98f8c7d"
const BASE_URL = "https://api.themoviedb.org/3"
const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjM1MjZjOTdhYTg3ODU1MGFiNzNlYThiOThmOGM3ZCIsIm5iZiI6MTc2NjU5NjYxNS42ODEsInN1YiI6IjY5NGMyMDA3MGIxNmM5YjlmOTE1NDUyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DfUE4C6r6dJ1-VuCWYQzBa_lP8dKjaVDcwG4Rzzqfco";
export const fetchTopRatedSeries = async () => {
    const res = await fetch(
        `${BASE_URL}/tv/top_rated?api_key=${API_KEY}`
    );
    const data = await res.json();
    return data.results;
};
const IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const titles = [
    "Alice in Borderland",
    "The Last of Us",
    "Breaking Bad",
    "IT: Welcome to Derry",
    "The Night Manager",
    "Wednesday",
    "The Peripheral",
    "Chernobyl",
    "Reacher",
    "Money Heist"
];

const titlesId = [
    { type: "tv", id: 110316 },
    { type: "tv", id: 100088 },
    { type: "movie", id: 1396 },
    { type: "movie", id: 200875 },
    { type: "movie", id: 120911 },
    { type: "tv", id: 119051 },
    { type: "movie", id: 159067 },
    { type: "movie", id: 87108 },
    { type: "movie", id: 108978 },
    { type: "tv", id: 71446 }
];
export const fetchAllTvShowsDetails = async () => {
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

export const fetchTvShowsLogos = async () => {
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

export const getDramaSeries = async () => {
    const response = await fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=18&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getCrimeSeries = async () => {
    const response = await fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=80&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getSciFiSeries = async () => {
    const response = await fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=10765&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getAnimeSeries = async () => {
    const response = await fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=16&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}

