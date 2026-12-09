import { FavoriteContext } from './FavoriteContext.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

export default function FavoriteProvider({ children }) {
    const [saved, setFavorites] = useLocalStorage('nota-oculta-favorites', []);
    const favorites = Array.isArray(saved) ? saved.filter((item) => item?.id != null) : [];

    function isFavorite(perfume) {
        return favorites.some((item) => item.id === perfume.id);
    }

    function toggleFavorite(perfume) {
        setFavorites((previous) => {
            const collection = Array.isArray(previous)
                ? previous.filter((item) => item?.id != null)
                : [];

            return collection.some((item) => item.id === perfume.id)
                ? collection.filter((item) => item.id !== perfume.id)
                : [...collection, perfume];
        });
    }

    return (
        <FavoriteContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoriteContext.Provider>
    );
}
