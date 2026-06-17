import { useRef } from 'react'
import Slider from 'react-slick'
import TopMovie from '../components/TopMovie'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import '../all/GenreCard.css'
import '../all/TopSeriesProp.css'
import Arrow from '../arrows/Arrow'

const TopMovies = ({ data }) => {
    const sliderRef = useRef(null)
    
    const settings = {
        speed: 500,
        slidesToShow: 4.5,
        slidesToScroll: 2,
        infinite: false,
        arrows: false,
        className: "top-10-slider",
        responsive: [
            { breakpoint: 1400, settings: { slidesToShow: 3.5 } },
            { breakpoint: 1100, settings: { slidesToShow: 2.5 } },
            { breakpoint: 768, settings: { slidesToShow: 1.5 } },
        ]
    }

    if (!data || !data.length) return null

    return (
        <div className="prime-row">
            <div className="prime-row-header">
                <h2 className="prime-row-title">Top 10 Movies in Prime Video</h2>
            </div>
            <div className="slider-wrapper" style={{ position: 'relative' }}>
                <Arrow direction="left" onClick={() => sliderRef.current.slickPrev()} />
                <Arrow direction="right" onClick={() => sliderRef.current.slickNext()} />
                <Slider ref={sliderRef} {...settings}>
                    {data.slice(0, 10).map((each, index) => (
                        <TopMovie TopMovieList={each} rank={index + 1} key={each.id} />
                    ))}
                </Slider>
            </div>
        </div>
    )
}

export default TopMovies