import { useState, useEffect, useRef } from 'react'
import Slider from 'react-slick'
import GenreCard from '../components/GenreCard'
import { fetchTopRatedSeries } from '../tvShowServices/apitv'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import '../all/GenreCard.css'
import Arrow from '../arrows/Arrow'

const TopRatedTvShows = () => {
    const sliderRef = useRef(null)
    const [data, setData] = useState([])
    
    const settings = {
        speed: 400, 
        slidesToShow: 6, 
        slidesToScroll: 3,
        infinite: false, 
        arrows: false,
        responsive: [
            { breakpoint: 1400, settings: { slidesToShow: 5, slidesToScroll: 3 } },
            { breakpoint: 1100, settings: { slidesToShow: 4, slidesToScroll: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 3, slidesToScroll: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        ]
    }

    useEffect(() => {
        fetchTopRatedSeries().then(setData).catch(console.error)
    }, [])

    if (!data.length) return null

    return (
        <div className="prime-row">
            <div className="prime-row-header">
                <h2 className="prime-row-title">Top Rated TV Shows</h2>
            </div>
            <div className="slider-wrapper" style={{ position: 'relative' }}>
                <Arrow direction="left" onClick={() => sliderRef.current.slickPrev()} />
                <Arrow direction="right" onClick={() => sliderRef.current.slickNext()} />
                <Slider ref={sliderRef} {...settings}>
                    {data.map(item => <GenreCard key={item.id} item={item} mediaType="tv" />)}
                </Slider>
            </div>
        </div>
    )
}

export default TopRatedTvShows