import '../all/HorrorProp.css'
const HorrorMovieList = (props) => {
    const { Horrmovie } = props
    const { poster_path } = Horrmovie
    return (
        <div className="div">
            <img
                className="img"
                src={`https://image.tmdb.org/t/p/original${poster_path}`}
            />
        </div>
    )
}
export default HorrorMovieList