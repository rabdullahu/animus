import { useState } from 'react';
import { X, Search, Heart, Loader2 } from 'lucide-react';
import { useAnime } from '../../context/AnimeContext';
import Button from '../Shared/Button';
import Input from '../Shared/Input';
import Select from '../Shared/Select';
import Textarea from '../Shared/Textarea';
import Badge from '../Shared/Badge';

const GENRE_LIST = [
    "Action", "Adventure", "Comedy", "Drama", "Fantasy",
    "Horror", "Mystery", "Romance", "Sci-Fi", "Slice of Life",
    "Sports", "Supernatural", "Thriller", "Psychological"
];

const ANIME_STATUSES = ["Watching", "Completed", "On Hold", "Dropped", "Plan to Watch"];

export default function AnimeFormModal({ onClose, editingAnime = null }) {
    const { addAnime, updateAnime } = useAnime();
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [malError, setMalError] = useState("");

    const [formData, setFormData] = useState(editingAnime || {
        title: '',
        englishTitle: '',
        coverImage: '',
        status: 'Plan to Watch',
        score: 0,
        episodesWatched: 0,
        totalEpisodes: 0,
        description: '',
        startDate: '',
        endDate: '',
        genres: [],
        rewatchCount: 0,
        isFavorite: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (type === 'number' || name === 'score' ? parseFloat(value) : value)
        }));
    };

    const handleGenreToggle = (genre) => {
        setFormData(prev => ({
            ...prev,
            genres: prev.genres.includes(genre)
                ? prev.genres.filter(g => g !== genre)
                : [...prev.genres, genre]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingAnime) {
            updateAnime(formData);
        } else {
            addAnime(formData);
        }
        onClose();
    };

    const handleSearchMAL = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setMalError("");
        try {
            const res = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(searchQuery)}&limit=5`);
            const data = await res.json();
            if (data.data) {
                setSearchResults(data.data);
                if (data.data.length === 0) setMalError("No results found.");
            } else {
                setMalError("API Error. Try again.");
            }
        } catch (err) {
            setMalError("Connection failed.");
        } finally {
            setIsSearching(false);
        }
    };

    const adoptMALData = (malAnime) => {
        setFormData(prev => ({
            ...prev,
            title: malAnime.title,
            englishTitle: malAnime.title_english || malAnime.title,
            coverImage: malAnime.images?.webp?.large_image_url || malAnime.images?.jpg?.large_image_url,
            totalEpisodes: malAnime.episodes || 0,
            description: malAnime.synopsis || "",
            genres: malAnime.genres?.map(g => g.name).filter(name => GENRE_LIST.includes(name)) || []
        }));
        setSearchResults([]);
        setSearchQuery("");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-12">
            <div
                className="absolute inset-0 bg-tesla-950/80 backdrop-blur-md"
                onClick={onClose}
            />

            <div className="relative w-full max-w-6xl bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 shadow-2xl flex flex-col max-h-full overflow-hidden">

                {/* Header */}
                <div className="p-4 md:p-6 border-b border-tesla-200 dark:border-tesla-800 flex justify-between items-center bg-white dark:bg-tesla-950 sticky top-0 z-10">
                    <div>
                        <h2 className="text-lg md:text-xl font-bold tracking-widest text-tesla-950 dark:text-white uppercase leading-none">
                            {editingAnime ? 'DATA CORRECTION' : 'INITIALIZING NEW ENTRY'}
                        </h2>
                        <p className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mt-2">Personal Anime Logging System</p>
                    </div>
                    <button onClick={onClose} className="text-tesla-400 hover:text-tesla-950 dark:hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="overflow-y-auto flex-1">
                    <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-tesla-200 dark:divide-tesla-800">

                        {/* Section 1: DB Linker */}
                        {!editingAnime && (
                            <div className="w-full lg:w-1/3 p-4 md:p-6 bg-tesla-100/50 dark:bg-tesla-900/50">
                                <h3 className="text-[9px] md:text-[10px] font-bold tracking-widest text-tesla-600 dark:text-tesla-400 uppercase mb-4">DATABASE QUERY (MAL)</h3>

                                <form onSubmit={handleSearchMAL} className="flex gap-2">
                                    <Input
                                        placeholder="Title query..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        wrapperClassName="flex-1"
                                    />
                                    <Button type="submit" variant="primary" className="px-4" disabled={isSearching}>
                                        {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                                    </Button>
                                </form>

                                {malError && <p className="text-[9px] md:text-[10px] text-red-500 font-bold uppercase tracking-widest mt-4">{malError}</p>}

                                {searchResults.length > 0 && (
                                    <div className="mt-4 space-y-2 max-h-[300px] lg:max-h-[500px] overflow-y-auto pr-2">
                                        {searchResults.map(result => (
                                            <div
                                                key={result.mal_id}
                                                onClick={() => adoptMALData(result)}
                                                className="flex gap-3 p-3 border border-tesla-200 dark:border-tesla-800 bg-white dark:bg-tesla-950 cursor-pointer hover:border-tesla-950 dark:hover:border-white transition-colors group"
                                            >
                                                <img
                                                    src={result.images?.webp?.image_url}
                                                    alt=""
                                                    className="w-10 h-14 object-cover filter grayscale group-hover:grayscale-0 transition-all"
                                                />
                                                <div className="flex-1 min-w-0 flex flex-col justify-center">
                                                    <h4 className="text-[10px] md:text-xs font-bold text-tesla-950 dark:text-white uppercase truncate tracking-wide">{result.title}</h4>
                                                    <p className="text-[9px] text-tesla-500 uppercase tracking-widest">
                                                        {result.year} • {result.episodes || '?'} EP
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Section 2: Form */}
                        <form onSubmit={handleSubmit} className="flex-1 p-4 md:p-6 space-y-6 md:space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <Input
                                    label="PRIMARY DESIGNATION *"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="SECONDARY DESIGNATION"
                                    name="englishTitle"
                                    value={formData.englishTitle}
                                    onChange={handleChange}
                                />
                            </div>

                            <Input
                                label="COVER ASSET URI"
                                name="coverImage"
                                type="url"
                                value={formData.coverImage}
                                onChange={handleChange}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <Select
                                    label="STATE"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    options={ANIME_STATUSES.map(s => ({ label: s.toUpperCase(), value: s }))}
                                />
                                <div className="flex flex-col">
                                    <label className="block text-[10px] uppercase tracking-widest font-bold text-tesla-600 dark:text-tesla-400 mb-2">
                                        EVALUATION SCORE
                                    </label>
                                    <div className="flex items-center gap-4 h-full border border-tesla-200 dark:border-tesla-800 px-4 py-2 bg-white dark:bg-tesla-950">
                                        <input
                                            type="range"
                                            name="score"
                                            min="0"
                                            max="10"
                                            step="0.5"
                                            value={formData.score}
                                            onChange={handleChange}
                                            className="flex-1 accent-tesla-950 dark:accent-white"
                                        />
                                        <span className="font-bold text-tesla-950 dark:text-white w-8 text-right underline underline-offset-4 decoration-accent">{formData.score}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                                <Input
                                    label="EP WATCHED"
                                    name="episodesWatched"
                                    type="number"
                                    min="0"
                                    value={formData.episodesWatched}
                                    onChange={handleChange}
                                />
                                <Input
                                    label="TOTAL EP"
                                    name="totalEpisodes"
                                    type="number"
                                    min="0"
                                    placeholder="0"
                                    value={formData.totalEpisodes}
                                    onChange={handleChange}
                                />
                                <Input
                                    label="START LOG"
                                    name="startDate"
                                    type="date"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    className="uppercase text-xs"
                                />
                                <Input
                                    label="END LOG"
                                    name="endDate"
                                    type="date"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    className="uppercase text-xs"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="block text-[10px] uppercase tracking-widest font-bold text-tesla-600 dark:text-tesla-400">GENRE CLASSIFICATION</label>
                                <div className="flex flex-wrap gap-2">
                                    {GENRE_LIST.map(genre => (
                                        <button
                                            key={genre}
                                            type="button"
                                            onClick={() => handleGenreToggle(genre)}
                                            className={`px-3 py-1.5 text-[9px] font-bold tracking-widest uppercase border transition-all ${formData.genres.includes(genre)
                                                    ? 'bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 border-tesla-950 dark:border-white'
                                                    : 'bg-white dark:bg-tesla-950 text-tesla-400 border-tesla-200 dark:border-tesla-800 hover:border-tesla-400'
                                                }`}
                                        >
                                            {genre}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Textarea
                                label="LOG DESCRIPTION / PERSONAL NOTES"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                            />

                            <div className="flex items-center gap-6 pt-4 border-t border-tesla-200 dark:border-tesla-800">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="relative">
                                        <input
                                            type="checkbox"
                                            name="isFavorite"
                                            checked={formData.isFavorite}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        <div className={`w-10 h-5 transition-colors ${formData.isFavorite ? 'bg-accent' : 'bg-tesla-200 dark:bg-tesla-800'}`} />
                                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white transition-transform ${formData.isFavorite ? 'translate-x-5' : 'translate-x-0'}`} />
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-tesla-600 dark:text-tesla-400 group-hover:text-tesla-950 dark:group-hover:text-white transition-colors">FAVORITE SELECTION</span>
                                </label>

                                <div className="flex-1 flex gap-2">
                                    <Input
                                        label="REWATCH COUNT"
                                        name="rewatchCount"
                                        type="number"
                                        min="0"
                                        value={formData.rewatchCount}
                                        onChange={handleChange}
                                        wrapperClassName="w-32"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4 sticky bottom-0 bg-white dark:bg-tesla-950 py-4 mt-auto">
                                <Button type="button" variant="secondary" onClick={onClose} className="flex-1 uppercase tracking-widest text-xs">
                                    ABORT
                                </Button>
                                <Button type="submit" variant="primary" className="flex-[2] uppercase tracking-widest text-xs">
                                    {editingAnime ? 'CONFIRM CHANGES' : 'INITIALIZE DATA'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
