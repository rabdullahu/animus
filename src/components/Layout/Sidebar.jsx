import { Link, useLocation } from 'react-router-dom';
import { Home, List, PieChart, Moon, Sun, Download, Upload, Plus } from 'lucide-react';
import { useAnime } from '../../context/AnimeContext';
import { animeListToCSV, csvToAnimeList } from '../../utils/csvUtils';

export default function Sidebar({ onAddAnimeClick, onLinkClick }) {
    const { theme, toggleTheme, bulkImport, animeList } = useAnime();
    const location = useLocation();

    const handleExportCSV = () => {
        const csvContent = animeListToCSV(animeList);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'animus_tracker_export.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleImportCSV = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.readAsText(file);
        reader.onload = (event) => {
            try {
                const csvData = event.target.result;
                const importedList = csvToAnimeList(csvData);

                if (importedList.length > 0) {
                    const confirmMerge = window.confirm(`Found ${importedList.length} entries. Would you like to MERGE with your existing data? (Cancel will REPLACE existing data)`);
                    bulkImport(importedList, confirmMerge);
                    alert('Data synchronization complete.');
                } else {
                    alert('Failed to import: File format error or empty dataset.');
                }
            } catch (error) {
                console.error(error);
                alert('An error occurred during interpretation of the file.');
            }
        };
        // Reset file input so same file can be imported again if needed
        e.target.value = '';
    };

    const navLinks = [
        { to: "/", icon: <Home size={18} />, label: "Dashboard" },
        { to: "/list", icon: <List size={18} />, label: "Library" },
        { to: "/statistics", icon: <PieChart size={18} />, label: "Insights" },
    ];

    return (
        <aside className="w-64 flex flex-col h-screen bg-white dark:bg-tesla-950 border-r border-tesla-200 dark:border-tesla-800 transition-colors">
            <div className="p-8 pb-4">
                <h1 className="text-2xl font-bold tracking-tight text-tesla-950 dark:text-white">ANIMUS.</h1>
            </div>

            <div className="px-6 mb-8 mt-4">
                <button
                    onClick={onAddAnimeClick}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-tesla-950 dark:bg-white text-white dark:text-tesla-950 font-medium text-sm transition-opacity hover:opacity-80 active:opacity-60"
                >
                    <Plus size={16} />
                    NEW ENTRY
                </button>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.to;
                    return (
                        <Link
                            key={link.to}
                            to={link.to}
                            onClick={onLinkClick}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${isActive
                                ? 'bg-tesla-100 dark:bg-tesla-900 text-tesla-950 dark:text-white font-medium'
                                : 'text-tesla-300 dark:text-tesla-300 hover:text-tesla-800 dark:hover:text-tesla-100 font-normal hover:bg-tesla-100/50 dark:hover:bg-tesla-900/50'
                                }`}
                        >
                            {link.icon}
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-tesla-200 dark:border-tesla-800 space-y-4">
                <div className="flex gap-2">
                    <button
                        onClick={handleExportCSV}
                        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 bg-tesla-100 dark:bg-tesla-900 text-tesla-800 dark:text-tesla-200 text-xs font-medium hover:bg-tesla-200 dark:hover:bg-tesla-800 transition-colors"
                    >
                        <Download size={14} /> EXPORT
                    </button>
                    <label className="flex-1 flex flex-col items-center justify-center gap-1 py-3 bg-tesla-100 dark:bg-tesla-900 text-tesla-800 dark:text-tesla-200 text-xs font-medium hover:bg-tesla-200 dark:hover:bg-tesla-800 transition-colors cursor-pointer">
                        <Upload size={14} /> IMPORT
                        <input type="file" accept=".csv" className="hidden" onChange={handleImportCSV} />
                    </label>
                </div>
                <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-4 py-3 border border-tesla-200 dark:border-tesla-800 text-tesla-800 dark:text-tesla-200 text-xs font-medium hover:bg-tesla-100 dark:hover:bg-tesla-900 transition-colors"
                >
                    {theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}
                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                </button>
            </div>
        </aside>
    );
}
