import { useFavorites } from "../context/FavoritesContext";
import GenreCard from "../components/GenreCard";
import "../all/Favorites.css";

const FavoritePage = () => {
    const { favorites, removeFavorite } = useFavorites();

    return (
        <div className="fav-container">
            <div className="fav-header">
                <h1 className="fav-title">My Stuff</h1>
            </div>

            {favorites.length === 0 ? (
                <div className="fav-empty">
                    <h2 className="fav-empty-title">Nothing to see here</h2>
                    <p className="fav-empty-text">Add your favorite movies and TV shows to your list to easily find them later.</p>
                </div>
            ) : (
                <div className="fav-grid">
                    {favorites.map(item => (
                        <div key={`${item.type}-${item.id}`} className="fav-grid-item">
                            <GenreCard item={item} mediaType={item.type} />
                            <button 
                                className="fav-remove-btn"
                                onClick={() => removeFavorite(item.id, item.type)}
                            >
                                ✖ Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FavoritePage;
