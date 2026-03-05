import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import AnimeFormModal from '../Anime/AnimeFormModal';
import { Menu, X } from 'lucide-react';

export default function Layout() {
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-tesla-100 dark:bg-tesla-900 font-sans transition-colors duration-300">
            {/* Mobile Backdrop */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-tesla-950/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
                fixed inset-y-0 left-0 z-50 lg:static lg:block
                transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0 transition-transform duration-300 ease-in-out
            `}>
                <Sidebar
                    onAddAnimeClick={() => {
                        setIsFormModalOpen(true);
                        setIsMobileMenuOpen(false);
                    }}
                    onLinkClick={() => setIsMobileMenuOpen(false)}
                />
            </div>

            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-tesla-950 border-b border-tesla-200 dark:border-tesla-800 z-30">
                    <h1 className="text-xl font-bold tracking-tight text-tesla-950 dark:text-white">ANIMUS.</h1>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-tesla-950 dark:text-white"
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </header>

                <main className="flex-1 h-full overflow-y-auto relative p-4 md:p-6 lg:p-12">
                    <Outlet />
                </main>
            </div>

            {isFormModalOpen && (
                <AnimeFormModal onClose={() => setIsFormModalOpen(false)} />
            )}
        </div>
    );
}
