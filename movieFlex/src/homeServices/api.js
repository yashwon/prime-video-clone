const API_KEY = "d23526c97aa878550ab73ea8b98f8c7d"
const BASE_URL = "https://api.themoviedb.org/3"
const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjM1MjZjOTdhYTg3ODU1MGFiNzNlYThiOThmOGM3ZCIsIm5iZiI6MTc2NjU5NjYxNS42ODEsInN1YiI6IjY5NGMyMDA3MGIxNmM5YjlmOTE1NDUyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DfUE4C6r6dJ1-VuCWYQzBa_lP8dKjaVDcwG4Rzzqfco";
export const fetchTopLoveStoryMovies = async () => {
    const res = await fetch(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749&sort_by=popularity.desc
`
    );
    const data = await res.json();
    return data.results;
};
export const fetchTopRatedMovies = async () => {
    const res = await fetch(
        `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
    );
    const data = await res.json();
    return data.results;
};

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";
const titles = [
    "Inception",
    "Extraction 2",
    "Oppenheimer",
    "Mad Max: Fury Road",
    "Tenet",
    "Batman v Superman",
    "John Wick: Chapter 4",
    "Spider-Man: No Way Home",
    "RRR",
    "Prisoners"
];

const titlesId = [
    { type: "movie", id: 27205 },
    { type: "movie", id: 697843 },
    { type: "movie", id: 872585 },
    { type: "movie", id: 76341 },
    { type: "movie", id: 577922 },
    { type: "movie", id: 209112 },
    { type: "movie", id: 603692 },
    { type: "movie", id: 634649 },
    { type: "movie", id: 579974 },
    { type: "movie", id: 146233 }
];
export const fetchAllHomeDetails = async () => {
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

export const fetchHomeLogos = async () => {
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

export const getActionMoviesHome = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getThrillerMoviesHome = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=53&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
export const getDocumentaryMovies = async () => {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99&sort_by=popularity.desc`)
    const data = await response.json()
    return data.results
}
