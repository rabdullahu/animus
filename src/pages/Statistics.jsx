import { useMemo } from 'react';
import { useAnime } from '../context/AnimeContext';
import { ANIME_STATUSES } from '../utils/constants';
import {
    BarChart, Bar,
    PieChart, Pie, Cell,
    XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function Statistics() {
    const { animeList, theme } = useAnime();

    const isDark = theme === 'dark';
    const textColor = isDark ? '#a3a3a3' : '#a3a3a3'; // tesla-300

    // 1. Total Watch Time
    const totalWatchTimeHours = useMemo(() => {
        const totalEpisodes = animeList.reduce((acc, a) => acc + (Number(a.episodesWatched) || 0), 0);
        // Assuming approx 24 mins per episode
        return (totalEpisodes * 24) / 60;
    }, [animeList]);

    // 2. Score Distribution (1-10)
    const scoreData = useMemo(() => {
        const counts = Array.from({ length: 10 }, (_, i) => ({ score: String(i + 1), count: 0 }));
        animeList.forEach(a => {
            const s = Math.round(Number(a.score)); // Grouping half points for simpler chart
            if (s > 0 && s <= 10) {
                counts[s - 1].count += 1;
            }
        });
        return counts;
    }, [animeList]);

    // 3. Status Donut
    const statusData = useMemo(() => {
        return ANIME_STATUSES.map(status => ({
            name: status.toUpperCase(),
            value: animeList.filter(a => a.status === status).length
        })).filter(d => d.value > 0);
    }, [animeList]);

    const STATUS_COLORS = {
        "WATCHING": "#3B82F6",     // accent
        "COMPLETED": isDark ? "#ffffff" : "#000000",   // foreground
        "ON HOLD": "#A3A3A3",      // muted
        "DROPPED": "#ef4444",      // red
        "PLAN TO WATCH": "#404040" // dark grey
    };

    // 4. Genre Breakdown
    const genreData = useMemo(() => {
        const counts = {};
        animeList.forEach(a => {
            if (a.genres) {
                a.genres.forEach(g => {
                    counts[g] = (counts[g] || 0) + 1;
                });
            }
        });

        return Object.entries(counts)
            .map(([name, value]) => ({ name: name.toUpperCase(), value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 8);
    }, [animeList]);

    const GENRE_COLORS = ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#A3A3A3', '#737373', '#525252', '#404040'];

    // Custom tooltips
    const customTooltipStyle = {
        backgroundColor: isDark ? '#111111' : '#FFFFFF',
        borderColor: isDark ? '#222222' : '#E2E2E2',
        color: isDark ? '#FFFFFF' : '#000000',
        borderRadius: '0px',
        borderWidth: '1px',
        boxShadow: 'none',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        fontSize: '10px',
        letterSpacing: '1px',
        padding: '12px'
    };

    if (animeList.length === 0) {
        return (
            <div className="py-32 text-center flex flex-col items-center justify-center border border-tesla-200 dark:border-tesla-800 border-dashed bg-white/50 dark:bg-tesla-950/50">
                <h1 className="text-xl font-bold tracking-widest text-tesla-950 dark:text-white uppercase mb-2">TELEMETRY UNAVAILABLE</h1>
                <p className="text-tesla-500 dark:text-tesla-400 text-sm">Add data to visualize statistics.</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in duration-500 pb-12 relative z-10 max-w-7xl mx-auto">
            <div className="border-b border-tesla-200 dark:border-tesla-800 pb-6">
                <h1 className="text-3xl font-bold tracking-tight text-tesla-950 dark:text-white uppercase">Telemetry</h1>
                <p className="text-tesla-500 dark:text-tesla-400 mt-2 text-sm font-medium tracking-wide">VIEWING DATA ANALYSIS</p>
            </div>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-tesla-200 dark:border-tesla-800">
                <div className="p-8 bg-white dark:bg-tesla-950 border-b md:border-b-0 md:border-r border-tesla-200 dark:border-tesla-800">
                    <p className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-4">LIFETIME WATCH TIME</p>
                    <h3 className="text-5xl font-light tracking-tighter text-tesla-950 dark:text-white">
                        {Math.floor(totalWatchTimeHours)} <span className="text-base font-bold tracking-widest uppercase text-accent ml-1">HRS</span>
                    </h3>
                </div>
                <div className="p-8 bg-white dark:bg-tesla-950 border-b lg:border-b-0 lg:border-r border-tesla-200 dark:border-tesla-800">
                    <p className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-4">TOTAL EPISODES</p>
                    <h3 className="text-5xl font-light tracking-tighter text-tesla-950 dark:text-white">
                        {animeList.reduce((acc, a) => acc + (Number(a.episodesWatched) || 0), 0)}
                    </h3>
                </div>
                <div className="p-8 bg-white dark:bg-tesla-950 border-b md:border-b-0 md:border-r border-tesla-200 dark:border-tesla-800">
                    <p className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-4">FAVORITED</p>
                    <h3 className="text-5xl font-light tracking-tighter text-tesla-950 dark:text-white">
                        {animeList.filter(a => a.isFavorite).length}
                    </h3>
                </div>
                <div className="p-8 bg-white dark:bg-tesla-950">
                    <p className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-4">REWATCH CYCLES</p>
                    <h3 className="text-5xl font-light tracking-tighter text-tesla-950 dark:text-white">
                        {animeList.reduce((acc, a) => acc + (Number(a.rewatchCount) || 0), 0)}
                    </h3>
                </div>
            </div>

            {/* Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Score Distribution */}
                <div className="p-8 bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 flex flex-col h-[400px]">
                    <h3 className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-8">SCORE DISTRIBUTION RATINGS</h3>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={scoreData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                                <XAxis dataKey="score" stroke={textColor} tickLine={false} axisLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <YAxis stroke={textColor} tickLine={false} axisLine={false} tickFormatter={(val) => Math.round(val)} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: isDark ? '#222222' : '#F4F4F4' }} />
                                <Bar dataKey="count" fill={isDark ? '#FFFFFF' : '#000000'} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Anime per Status Donut */}
                <div className="p-8 bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 flex flex-col h-[400px]">
                    <h3 className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-8">ENTRY STATUS RATIOS</h3>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    innerRadius={90}
                                    outerRadius={120}
                                    paddingAngle={2}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#3B82F6'} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={customTooltipStyle} />
                                <Legend verticalAlign="bottom" height={36} iconType="square" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Genres Breakdown */}
                <div className="p-8 bg-white dark:bg-tesla-950 border border-tesla-200 dark:border-tesla-800 flex flex-col h-[450px] lg:col-span-2">
                    <h3 className="text-[10px] font-bold tracking-widest text-tesla-500 dark:text-tesla-400 uppercase mb-8">PREDOMINANT CLASSIFICATIONS</h3>
                    <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={genreData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                                <XAxis type="number" stroke={textColor} tickLine={false} axisLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <YAxis type="category" dataKey="name" stroke={textColor} tickLine={false} axisLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: isDark ? '#FFFFFF' : '#000000' }} />
                                <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: isDark ? '#222222' : '#F4F4F4' }} />
                                <Bar dataKey="value" barSize={20}>
                                    {genreData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={GENRE_COLORS[index % GENRE_COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
}
