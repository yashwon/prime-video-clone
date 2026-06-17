
import Slider from 'react-slick'
import MovieCard from '../components/MovieCard'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import '../all/banner.css'
import Arrow from '../arrows/Arrow'
import { useRef, useState, useEffect } from "react"
import { fetchMovieVideos, fetchSeriesVideos } from '../services/apip'

const BannerSlider = ({ data, logos }) => {
    const sliderRef = useRef(null)
    const [mergedMovies, setMergedMovies] = useState([])
    const [currentSlide, setCurrentSlide] = useState(0)

    useEffect(() => {
        const prepareData = async () => {
            const moviesWithDetails = await Promise.all(data.map(async (movie) => {
                const match = logos.find(
                    l => l.id === movie.id && l.type === movie.type
                );
                
                let videoData = null;
                if (movie.type === 'movie') {
                    videoData = await fetchMovieVideos(movie.id);
                } else {
                    videoData = await fetchSeriesVideos(movie.id);
                }

                return { 
                    ...movie, 
                    logo: match?.logo || null,
                    videoKey: videoData?.key || null
                };
            }));
            setMergedMovies(moviesWithDetails);
        };

        if (data.length && logos.length) {
            prepareData();
        }
    }, [data, logos]);

    const handleBeforeChange = (oldIndex, newIndex) => {
        setCurrentSlide(newIndex);
        const overlay = document.querySelector('.transition-overlay');
        if (!overlay) return;

        overlay.style.opacity = '0.6';

        setTimeout(() => {
            overlay.style.opacity = '0';
        }, 450);
    };

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 8000,
        arrows: false,
        fade: true,
        cssEase: 'ease-in-out',
        beforeChange: handleBeforeChange,
    }

    if (!mergedMovies.length) return null;

    return (
        <div className="banner-container">
            <div className="slider-wrapper">
                <Arrow direction="left" onClick={() => sliderRef.current.slickPrev()} />
                <Arrow direction="right" onClick={() => sliderRef.current.slickNext()} />
                <Slider ref={sliderRef} {...settings}>
                    {mergedMovies.map((movie, index) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            isActive={index === currentSlide}
                        />
                    ))}
                </Slider>
            </div>
        </div>
    )
}
export default BannerSlider





