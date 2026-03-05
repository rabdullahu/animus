import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnime } from '../context/AnimeContext';
import AnimeCard from '../components/Anime/AnimeCard';
import { PlayCircle, CheckCircle2, PauseCircle, XCircle, Clock, Star, Shuffle, TrendingUp } from 'lucide-react';
import { ANIME_STATUSES } from '../utils/constants';

export default function Dashboard() {
    const { animeList } = useAnime();
    const navigate = useNavigate();

    // Compute stats
    const stats = useMemo(() => {
        const counts = ANIME_STATUSES.reduce((acc, status) => {
            acc[status] = animeList.filter(a => a.status === status).length;
            return acc;
        }, {});

        const completedWithScore = animeList.filter(a => a.status === 'Completed' && a.score > 0);
        const avgScore = completedWithScore.length > 0
            ? (completedWithScore.reduce((acc, a) => acc + Number(a.score), 0) / completedWithScore.length).toFixed(1)
            : 0;

        return { counts, avgScore, total: animeList.length };
    }, [animeList]);

    const currentlyWatching = useMemo(() => {
        return animeList
            .filter(a => a.status === 'Watching')
            .sort((a, b) => new Date(b.lastUpdated || b.dateAdded) - new Date(a.lastUpdated || a.dateAdded))
            .slice(0, 3);
    }, [animeList]);

    const recentlyUpdated = useMemo(() => {
        return animeList
            .sort((a, b) => new Date(b.lastUpdated || b.dateAdded) - new Date(a.lastUpdated || a.dateAdded))
            .slice(0, 4);
    }, [animeList]);

    const handleRandomPick = () => {
        const ptw = animeList.filter(a => a.status === 'Plan to Watch');
        if (ptw.length === 0) {
            alert("Your 'Plan to Watch' list is empty!");
            return;
        }
        const randomIndex = Math.floor(Math.random() * ptw.length);
        navigate(`/anime/${ptw[randomIndex].id}`);
    };

    const statusIcons = {
        "Watching": <PlayCircle className="text-accent" size={20} />,
        "Completed": <CheckCircle2 className="text-tesla-950 dark:text-white" size={20} />,
        "On Hold": <PauseCircle className="text-tesla-500" size={20} />,
        "Dropped": <XCircle className="text-red-500" size={20} />,
        "Plan to Watch": <Clock className="text-tesla-400" size={20} />
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-500 relative z-10 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-tesla-200 dark:border-tesla-800 pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-tesla-950 dark:text-white uppercase">Overview</h1>
                    <p className="text-tesla-500 dark:text-tesla-400 mt-2 text-sm font-medium tracking-wide">
                        {stats.total} ENTRIES IN DATABASE
                    </p>
                </div>
                <button
                    onClick={handleRandomPick}
                    className="flex items-center gap-2 px-6 py-3 bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 font-bold text-sm tracking-wider hover:opacity-80 active:opacity-60 transition-opacity"
                >
                    <Shuffle size={16} /> RANDOM PICK
                </button>
            </div>

            {/* Dashboard Grid - Mobile optimized */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border border-tesla-200 dark:border-tesla-800">
                {ANIME_STATUSES.map((status, index) => (
                    <div key={status} className={`p-4 md:p-6 flex flex-col items-center justify-center text-center bg-white dark:bg-tesla-950 border-r border-b lg:border-b-0 border-tesla-200 dark:border-tesla-800 ${index === ANIME_STATUSES.length - 1 ? 'lg:border-r-0' : ''}`}>
                        <div className="mb-2 md:mb-3 opacity-80 scale-75 md:scale-100">
                            {statusIcons[status]}
                        </div>
                        <span className="text-2xl md:text-3xl font-light text-tesla-950 dark:text-white tracking-tighter">{stats.counts[status]}</span>
                        <span className="text-[9px] md:text-[10px] font-bold text-tesla-500 dark:text-tesla-400 uppercase tracking-widest mt-1 md:mt-2 block w-full truncate">{status}</span>
                    </div>
                ))}
                <div className="p-4 md:p-6 flex flex-col items-center justify-center text-center bg-tesla-100 dark:bg-tesla-900 border-t md:border-t-0 md:border-l lg:border-l-0 border-tesla-200 dark:border-tesla-800 sm:col-span-2 md:col-span-1 lg:col-span-1">
                    <div className="mb-2 md:mb-3 scale-75 md:scale-100">
                        <Star className="text-accent fill-accent" size={20} />
                    </div>
                    <span className="text-2xl md:text-3xl font-light text-tesla-950 dark:text-white tracking-tighter">{stats.avgScore}</span>
                    <span className="text-[9px] md:text-[10px] font-bold text-tesla-500 dark:text-tesla-400 uppercase tracking-widest mt-1 md:mt-2 block w-full">AV. SCORE</span>
                </div>
            </div>

            {/* Favorites Shelf */}
            {animeList.filter(a => a.isFavorite).length > 0 && (
                <div className="space-y-4 md:space-y-6">
                    <div className="flex items-center gap-3 text-tesla-950 dark:text-white border-b border-tesla-200 dark:border-tesla-800 pb-4">
                        <Heart size={20} className="fill-accent text-accent" />
                        <h2 className="text-xs md:text-sm font-bold tracking-widest uppercase">Favorites Shelf</h2>
                    </div>
                    <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
                        {animeList.filter(a => a.isFavorite).map(anime => (
                            <div key={anime.id} className="min-w-[160px] md:min-w-[200px] w-[160px] md:w-[200px] border border-tesla-200 dark:border-tesla-800 group cursor-pointer bg-white dark:bg-tesla-950" onClick={() => navigate(`/anime/${anime.id}`)}>
                                <div className="aspect-[3/4] overflow-hidden bg-tesla-100 dark:bg-tesla-900">
                                    {anime.coverImage ? (
                                        <img src={anime.coverImage} alt="" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-tesla-400">NO IMAGE</div>
                                    )}
                                </div>
                                <div className="p-2 md:p-3">
                                    <h4 className="text-[9px] md:text-[10px] font-bold text-tesla-950 dark:text-white uppercase truncate tracking-wide">{anime.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

                {/* Currently Watching */}
                <div className="lg:col-span-2 space-y-4 md:space-y-6">
                    <div className="flex items-center justify-between border-b border-tesla-200 dark:border-tesla-800 pb-4">
                        <div className="flex items-center gap-3 text-tesla-950 dark:text-white">
                            <TrendingUp size={20} />
                            <h2 className="text-xs md:text-sm font-bold tracking-widest uppercase">Currently Watching</h2>
                        </div>
                    </div>
                    {currentlyWatching.length === 0 ? (
                        <div className="p-8 md:p-12 text-center text-xs md:text-sm font-medium tracking-wide text-tesla-500 dark:text-tesla-400 border border-tesla-200 dark:border-tesla-800 border-dashed">
                            NO ACTIVE SERIES
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {currentlyWatching.map(anime => (
                                <AnimeCard key={anime.id} anime={anime} onEdit={() => { }} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Recently Updated */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-tesla-200 dark:border-tesla-800 pb-4">
                        <div className="flex items-center gap-3 text-tesla-950 dark:text-white">
                            <Clock size={20} />
                            <h2 className="text-sm font-bold tracking-widest uppercase">Recent Activity</h2>
                        </div>
                    </div>

                    <div className="border border-tesla-200 dark:border-tesla-800 bg-white dark:bg-tesla-950">
                        {recentlyUpdated.length === 0 ? (
                            <div className="p-8 text-center text-xs font-medium tracking-widest text-tesla-400 uppercase">
                                No Activity Logged
                            </div>
                        ) : (
                            <div className="divide-y divide-tesla-200 dark:divide-tesla-800">
                                {recentlyUpdated.map(anime => (
                                    <div key={anime.id} className="p-4 hover:bg-tesla-50 dark:hover:bg-tesla-900 transition-colors cursor-pointer group" onClick={() => navigate(`/anime/${anime.id}`)}>
                                        <div className="flex gap-4">
                                            <div className="w-12 h-16 bg-tesla-100 dark:bg-tesla-900 overflow-hidden shrink-0 filter grayscale group-hover:grayscale-0 transition-all duration-300">
                                                {anime.coverImage && <img src={anime.coverImage} alt="" className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-screen" />}
                                            </div>
                                            <div className="flex-1 min-w-0 flex flex-col justify-center">
                                                <h4 className="font-bold text-tesla-950 dark:text-white text-xs tracking-wide uppercase truncate">{anime.title}</h4>
                                                <p className="text-[10px] text-accent font-bold mt-1 tracking-widest uppercase">{anime.status}</p>
                                                <div className="text-[10px] font-medium text-tesla-500 dark:text-tesla-400 mt-1 uppercase tracking-wider gap-2 flex">
                                                    <span>EP {anime.episodesWatched} / {anime.totalEpisodes || '?'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
