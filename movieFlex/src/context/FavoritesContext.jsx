import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        try {
            const stored = localStorage.getItem("primevideo_favorites");
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("primevideo_favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (item) => {
        setFavorites(prev => {
            if (prev.find(f => f.id === item.id && f.type === item.type)) return prev;
            return [...prev, item];
        });
    };

    const removeFavorite = (id, type) => {
        setFavorites(prev => prev.filter(f => !(f.id === id && f.type === type)));
    };

    const isFavorite = (id, type) => {
        return favorites.some(f => f.id === id && f.type === type);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
