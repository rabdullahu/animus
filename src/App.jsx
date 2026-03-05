import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import AnimeList from './pages/AnimeList';
import AnimeDetail from './pages/AnimeDetail';
import Statistics from './pages/Statistics';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="list" element={<AnimeList />} />
                <Route path="anime/:id" element={<AnimeDetail />} />
                <Route path="statistics" element={<Statistics />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}

export default App;
