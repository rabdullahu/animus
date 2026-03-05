import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import Badge from '../Shared/Badge';

export default function AnimeCard({ anime, onEdit }) {
    const {
        id,
        title,
        englishTitle,
        coverImage,
        status,
        score,
        episodesWatched,
        totalEpisodes,
        isFavorite,
        genres
    } = anime;

    return (
        <div className="group flex flex-col bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 hover:border-tesla-950 dark:hover:border-white transition-colors duration-300">

            {/* Cover Image Section */}
            <div className="relative aspect-[3/4] overflow-hidden bg-tesla-100 dark:bg-tesla-900">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={title}
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-tesla-300 dark:text-tesla-700 font-bold tracking-widest text-xs uppercase">
                        No Image
                    </div>
                )}

                {/* Minimal over-image data */}
                <div className="absolute top-3 left-3">
                    <Badge variant={status} className="bg-white/90 dark:bg-tesla-950/90 backdrop-blur-md">{status}</Badge>
                </div>

                {isFavorite && (
                    <div className="absolute top-3 right-3 text-white">
                        <Heart className="fill-current drop-shadow-md" size={18} />
                    </div>
                )}

                <div className="absolute bottom-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button
                        onClick={(e) => { e.preventDefault(); onEdit(anime); }}
                        className="px-4 py-2 bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 text-[10px] font-bold tracking-widest uppercase hover:bg-accent dark:hover:bg-accent hover:text-white"
                    >
                        EDIT
                    </button>
                </div>
            </div>

            {/* Content Section */}
            <Link to={`/anime/${id}`} className="flex flex-col flex-1 p-4">

                <div className="flex justify-between items-start mb-1 gap-2">
                    <h3 className="font-bold text-tesla-950 dark:text-white uppercase tracking-wide text-sm line-clamp-2 leading-snug group-hover:text-accent transition-colors">
                        {title}
                    </h3>
                    {score > 0 && (
                        <span className="shrink-0 text-xs font-bold text-tesla-950 dark:text-white bg-tesla-100 dark:bg-tesla-800 px-2.5 py-1">
                            {score}
                        </span>
                    )}
                </div>

                {englishTitle && (
                    <p className="text-[10px] text-tesla-500 dark:text-tesla-400 uppercase tracking-widest line-clamp-1 mb-3">
                        {englishTitle}
                    </p>
                )}

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-tesla-100 dark:border-tesla-800">
                    <div className="text-[10px] uppercase tracking-widest font-bold text-tesla-500 dark:text-tesla-400">
                        EP {episodesWatched || 0} / {totalEpisodes || '?'}
                    </div>
                    <ArrowRight size={14} className="text-tesla-300 dark:text-tesla-600 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
            </Link>
        </div>
    );
}
