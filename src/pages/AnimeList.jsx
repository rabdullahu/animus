import { useState, useMemo, useEffect } from 'react';
import { useAnime } from '../context/AnimeContext';
import AnimeCard from '../components/Anime/AnimeCard';
import AnimeFormModal from '../components/Anime/AnimeFormModal';
import Input from '../components/Shared/Input';
import Select from '../components/Shared/Select';
import Badge from '../components/Shared/Badge';
import { Search, LayoutGrid, List as ListIcon, Heart } from 'lucide-react';
import { ANIME_STATUSES, GENRE_LIST } from '../utils/constants';

export default function AnimeList() {
    const { animeList, updateAnime } = useAnime();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [genreFilter, setGenreFilter] = useState('All');
    const [sortBy, setSortBy] = useState('dateAdded');
    const [viewMode, setViewMode] = useState('grid');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [editingAnime, setEditingAnime] = useState(null);

    // Keyboard shortcut for search
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
                document.getElementById('anime-search').focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const filteredAndSorted = useMemo(() => {
        return animeList
            .filter(anime => {
                // Text Match
                const matchesSearch =
                    anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    (anime.englishTitle && anime.englishTitle.toLowerCase().includes(searchQuery.toLowerCase()));

                // Filters Match
                const matchesStatus = statusFilter === 'All' || anime.status === statusFilter;
                const matchesGenre = genreFilter === 'All' || (anime.genres && anime.genres.includes(genreFilter));
                const matchesFav = !showFavoritesOnly || anime.isFavorite;

                return matchesSearch && matchesStatus && matchesGenre && matchesFav;
            })
            .sort((a, b) => {
                if (sortBy === 'title') return a.title.localeCompare(b.title);
                if (sortBy === 'score') return Number(b.score) - Number(a.score);
                if (sortBy === 'episodes') return Number(b.episodesWatched) - Number(a.episodesWatched);
                // default dateAdded
                return new Date(b.dateAdded) - new Date(a.dateAdded);
            });
    }, [animeList, searchQuery, statusFilter, genreFilter, sortBy, showFavoritesOnly]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500 relative z-10 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-tesla-200 dark:border-tesla-800 pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-tesla-950 dark:text-white uppercase">Library</h1>
                    <p className="text-tesla-500 dark:text-tesla-400 mt-2 text-sm font-medium tracking-wide">
                        {filteredAndSorted.length} RESULTS
                    </p>
                </div>

                {/* View Toggles */}
                <div className="flex border border-tesla-200 dark:border-tesla-800 p-1 bg-white dark:bg-tesla-950">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-tesla-950 dark:bg-white text-white dark:text-tesla-950' : 'text-tesla-500 dark:text-tesla-400 hover:text-tesla-950 dark:hover:text-white'}`}
                    >
                        <LayoutGrid size={18} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-tesla-950 dark:bg-white text-white dark:text-tesla-950' : 'text-tesla-500 dark:text-tesla-400 hover:text-tesla-950 dark:hover:text-white'}`}
                    >
                        <ListIcon size={18} />
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white dark:bg-tesla-950 p-4 md:p-6 border border-tesla-200 dark:border-tesla-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 items-end relative z-20">
                <div className="md:col-span-2 lg:col-span-2 relative">
                    <Input
                        id="anime-search"
                        label="Search Database"
                        icon={Search}
                        placeholder="Title... (Press '/')"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                </div>
                <Select
                    label="Watch Status"
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    options={[
                        { label: 'ALL STATUSES', value: 'All' },
                        ...ANIME_STATUSES.map(s => ({ label: s.toUpperCase(), value: s }))
                    ]}
                />
                <Select
                    label="Genre Filter"
                    value={genreFilter}
                    onChange={e => setGenreFilter(e.target.value)}
                    options={[
                        { label: 'ALL GENRES', value: 'All' },
                        ...GENRE_LIST.map(g => ({ label: g.toUpperCase(), value: g }))
                    ]}
                />
                <div className="flex gap-4 h-full">
                    <Select
                        label="Sort By"
                        value={sortBy}
                        wrapperClassName="flex-1"
                        onChange={e => setSortBy(e.target.value)}
                        options={[
                            { label: 'LATEST ADDED', value: 'dateAdded' },
                            { label: 'TITLE (A-Z)', value: 'title' },
                            { label: 'SCORE (HIGH-LOW)', value: 'score' },
                            { label: 'EPISODES WATCHED', value: 'episodes' },
                        ]}
                    />
                    <button
                        onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                        className={`px-4 flex items-center justify-center border transition-all h-[42px] mt-auto ${showFavoritesOnly
                            ? 'bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 border-tesla-950 dark:border-white'
                            : 'bg-white dark:bg-tesla-950 border-tesla-200 dark:border-tesla-800 text-tesla-400 hover:text-tesla-950 dark:hover:text-white'
                            }`}
                        title="Toggle Favorites Only"
                    >
                        <Heart size={18} className={showFavoritesOnly ? "fill-current" : ""} />
                    </button>
                </div>
            </div>

            {/* Results View */}
            {filteredAndSorted.length === 0 ? (
                <div className="py-20 md:py-32 text-center flex flex-col items-center justify-center border border-tesla-200 dark:border-tesla-800 border-dashed bg-white/50 dark:bg-tesla-950/50">
                    <h3 className="text-xl font-bold text-tesla-950 dark:text-white tracking-widest uppercase">No Matches Found</h3>
                    <p className="text-tesla-500 dark:text-tesla-400 mt-2 text-sm">Adjust your filters or search query.</p>
                </div>
            ) : (
                viewMode === 'grid' ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 pb-12">
                        {filteredAndSorted.map(anime => (
                            <AnimeCard key={anime.id} anime={anime} onEdit={setEditingAnime} />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4 pb-12">
                        {filteredAndSorted.map(anime => (
                            <div key={anime.id} className="bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 p-4 flex items-center justify-between gap-6 hover:border-tesla-950 dark:hover:border-white transition-colors w-full">
                                <div className="flex items-center gap-6 flex-1 min-w-0">
                                    <div className="w-16 h-20 bg-tesla-100 dark:bg-tesla-900 shrink-0 filter grayscale hover:grayscale-0 transition-all">
                                        {anime.coverImage && <img src={anime.coverImage} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                    <div className="flex flex-col justify-center min-w-0 flex-1">
                                        <h3 className="font-bold text-tesla-950 dark:text-white text-lg truncate uppercase tracking-widest mb-2">
                                            {anime.title} {anime.isFavorite && <Heart className="inline text-accent fill-current ml-2" size={16} />}
                                        </h3>
                                        <div className="flex items-center gap-4 flex-wrap">
                                            <Badge variant={anime.status}>{anime.status}</Badge>
                                            {anime.score > 0 && (
                                                <span className="text-[10px] font-bold text-tesla-950 dark:text-white uppercase tracking-widest bg-tesla-100 dark:bg-tesla-800 px-2 py-1">
                                                    ★ {anime.score}
                                                </span>
                                            )}
                                            <span className="text-[10px] font-bold text-tesla-500 dark:text-tesla-400 uppercase tracking-widest">
                                                EP {anime.episodesWatched} / {anime.totalEpisodes || '?'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setEditingAnime(anime)}
                                    className="px-6 py-3 text-xs font-bold tracking-widest uppercase bg-tesla-100 hover:bg-tesla-200 dark:bg-tesla-900 dark:hover:bg-tesla-800 text-tesla-950 dark:text-white transition-colors hidden sm:block"
                                >
                                    EDIT
                                </button>
                            </div>
                        ))}
                    </div>
                )
            )}

            {/* Edit Modal */}
            {editingAnime && (
                <AnimeFormModal
                    editingAnime={editingAnime}
                    onClose={() => setEditingAnime(null)}
                />
            )}
        </div>
    );
}
