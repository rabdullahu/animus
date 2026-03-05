import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Star, Calendar, Clock, Tag, Edit3, ChevronLeft, TrendingUp } from 'lucide-react';
import { useAnime } from '../context/AnimeContext';
import Badge from '../components/Shared/Badge';
import AnimeFormModal from '../components/Anime/AnimeFormModal';

export default function AnimeDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getAnimeById } = useAnime();
    const [anime, setAnime] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        const data = getAnimeById(id);
        if (data) {
            setAnime(data);
        } else {
            navigate('/');
        }
    }, [id, getAnimeById, navigate]);

    if (!anime) return null;

    const progressPercent = anime.totalEpisodes ? (anime.episodesWatched / anime.totalEpisodes) * 100 : 0;

    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            {/* Header / Nav */}
            <div className="flex items-center justify-between border-b border-tesla-200 dark:border-tesla-800 pb-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-tesla-500 hover:text-tesla-950 dark:hover:text-white transition-colors"
                >
                    <ChevronLeft size={16} /> BACK TO DATABASE
                </button>
                <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-2 bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 text-[10px] font-bold tracking-widest hover:opacity-80 transition-opacity"
                >
                    <Edit3 size={14} /> EDIT ENTRY
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                {/* Left Column: Cover */}
                <div className="w-full md:w-1/2 md:mx-auto lg:w-1/3 xl:w-1/4 shrink-0">
                    <div className="relative aspect-[3/4] overflow-hidden border border-tesla-200 dark:border-tesla-800 bg-white dark:bg-tesla-950">
                        {anime.coverImage ? (
                            <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" />
                        ) : (
                            <div className="w-full h-full bg-tesla-100 dark:bg-tesla-900 flex items-center justify-center font-bold tracking-widest uppercase text-tesla-400 text-sm">
                                NO IMAGE
                            </div>
                        )}

                        {anime.isFavorite && (
                            <div className="absolute top-4 right-4 text-white bg-tesla-950 dark:bg-white dark:text-tesla-950 p-2 border border-tesla-800 dark:border-tesla-200">
                                <Heart className="fill-current" size={16} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Info */}
                <div className="flex-1 space-y-8 md:space-y-12">

                    <div>
                        <div className="flex flex-wrap gap-2 md:gap-3 mb-3 md:mb-4 items-center">
                            <Badge variant={anime.status}>{anime.status}</Badge>
                            {anime.score > 0 && (
                                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest bg-tesla-100 dark:bg-tesla-900 text-tesla-950 dark:text-white px-2 md:px-3 py-1">
                                    SCORE: {anime.score}
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-tesla-950 dark:text-white uppercase leading-tight mb-2 md:mb-4">
                            {anime.title}
                        </h1>
                        {anime.englishTitle && (
                            <h2 className="text-[10px] md:text-sm text-tesla-500 dark:text-tesla-400 font-bold uppercase tracking-widest">
                                ALT / {anime.englishTitle}
                            </h2>
                        )}
                    </div>

                    {/* Progress */}
                    <div className="border border-tesla-200 dark:border-tesla-800 p-4 md:p-6 bg-white dark:bg-tesla-950">
                        <div className="flex justify-between items-end mb-4">
                            <span className="text-[9px] md:text-[10px] font-bold tracking-widest uppercase text-tesla-500 dark:text-tesla-400">EPISODE PROGRESS</span>
                            <span className="text-2xl md:text-3xl font-light tracking-tighter text-tesla-950 dark:text-white leading-none">
                                {anime.episodesWatched} <span className="text-lg text-tesla-300 dark:text-tesla-700 font-medium tracking-normal">/ {anime.totalEpisodes || '?'}</span>
                            </span>
                        </div>

                        {anime.totalEpisodes && (
                            <div className="w-full h-1 bg-tesla-100 dark:bg-tesla-900 overflow-hidden">
                                <div
                                    className="h-full bg-tesla-950 dark:bg-white transition-all duration-1000 ease-out"
                                    style={{ width: `${progressPercent}%` }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-tesla-200 dark:border-tesla-800 bg-white dark:bg-tesla-950">
                        <div className="p-4 md:p-6 border-b border-r lg:border-b-0 border-tesla-200 dark:border-tesla-800">
                            <p className="text-[9px] md:text-[10px] text-tesla-500 dark:text-tesla-400 uppercase font-bold tracking-widest mb-1 md:mb-2">START DATE</p>
                            <p className="font-medium text-tesla-950 dark:text-white text-xs md:text-sm">{anime.startDate || '—'}</p>
                        </div>
                        <div className="p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-tesla-200 dark:border-tesla-800">
                            <p className="text-[9px] md:text-[10px] text-tesla-500 dark:text-tesla-400 uppercase font-bold tracking-widest mb-1 md:mb-2">END DATE</p>
                            <p className="font-medium text-tesla-950 dark:text-white text-xs md:text-sm">{anime.endDate || '—'}</p>
                        </div>
                        <div className="p-4 md:p-6 border-r border-tesla-200 dark:border-tesla-800">
                            <p className="text-[9px] md:text-[10px] text-tesla-500 dark:text-tesla-400 uppercase font-bold tracking-widest mb-1 md:mb-2">REWATCHES</p>
                            <p className="font-medium text-tesla-950 dark:text-white text-xs md:text-sm">{anime.rewatchCount || 0}</p>
                        </div>
                        <div className="p-4 md:p-6 border-tesla-200 dark:border-tesla-800">
                            <p className="text-[9px] md:text-[10px] text-tesla-500 dark:text-tesla-400 uppercase font-bold tracking-widest mb-1 md:mb-2">ADDED</p>
                            <p className="font-medium text-tesla-950 dark:text-white text-xs md:text-sm tracking-wide">
                                {new Date(anime.dateAdded).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    {/* Genres */}
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-bold tracking-widest text-tesla-400 uppercase">GENRE CLASSIFICATION</h3>
                        <div className="flex flex-wrap gap-2">
                            {anime.genres.length > 0 ? (
                                anime.genres.map(genre => (
                                    <span key={genre} className="px-4 py-2 bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 text-[10px] font-bold tracking-widest text-tesla-800 dark:text-tesla-200 uppercase hover:border-tesla-950 dark:hover:border-white transition-colors">
                                        {genre}
                                    </span>
                                ))
                            ) : (
                                <span className="text-xs text-tesla-400 italic">No genres assigned.</span>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-4 border-t border-tesla-200 dark:border-tesla-800 pt-8 lg:pt-12">
                        <h3 className="text-[10px] font-bold tracking-widest text-tesla-400 uppercase">PRIMARY DATA / DESCRIPTION</h3>
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="text-tesla-800 dark:text-tesla-200 text-sm md:text-base leading-relaxed whitespace-pre-wrap font-light">
                                {anime.description || 'No description available in the local log.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {isEditModalOpen && (
                <AnimeFormModal
                    editingAnime={anime}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        const fresh = getAnimeById(id);
                        if (fresh) setAnime(fresh);
                    }}
                />
            )}
        </div>
    );
}
