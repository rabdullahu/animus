import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AnimeContext = createContext();

export function AnimeProvider({ children }) {
    const [animeList, setAnimeList] = useLocalStorage('animus-data', []);
    const [theme, setTheme] = useLocalStorage('animus-theme', 'dark');

    // Apply theme to document
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

    const addAnime = (anime) => {
        const newAnime = {
            ...anime,
            id: anime.id || crypto.randomUUID(),
            dateAdded: anime.dateAdded || new Date().toISOString()
        };
        setAnimeList(prev => [newAnime, ...prev]);
        return newAnime;
    };

    const updateAnime = (idOrAnime, updatedData = null) => {
        let id, data;
        if (typeof idOrAnime === 'object') {
            id = idOrAnime.id;
            data = idOrAnime;
        } else {
            id = idOrAnime;
            data = updatedData;
        }

        setAnimeList(prev => prev.map(anime => (
            anime.id === id
                ? { ...anime, ...data, lastUpdated: new Date().toISOString() }
                : anime
        )));
    };

    const deleteAnime = (id) => {
        setAnimeList(prev => prev.filter(anime => anime.id !== id));
    };

    const getAnimeById = (id) => {
        return animeList.find(anime => anime.id === id);
    };

    const bulkImport = (newList, merge = false) => {
        if (!Array.isArray(newList)) return false;

        if (merge) {
            setAnimeList(prev => {
                const existingIds = new Set(prev.map(a => a.id));
                const filteredNew = newList.filter(a => !existingIds.has(a.id));
                return [...filteredNew, ...prev];
            });
        } else {
            setAnimeList(newList);
        }
        return true;
    };

    const resetData = () => {
        if (window.confirm("Are you sure you want to delete all entries? This cannot be undone.")) {
            setAnimeList([]);
        }
    };

    const value = {
        animeList,
        addAnime,
        updateAnime,
        deleteAnime,
        getAnimeById,
        bulkImport,
        resetData,
        theme,
        toggleTheme,
    };

    return (
        <AnimeContext.Provider value={value}>
            {children}
        </AnimeContext.Provider>
    );
}

export function useAnime() {
    const context = useContext(AnimeContext);
    if (context === undefined) {
        throw new Error('useAnime must be used within an AnimeProvider');
    }
    return context;
}
