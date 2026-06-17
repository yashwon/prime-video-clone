import NavBar from './components/navbar'
import Home from './pages/Home'
import './App.css'
import { useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Homemovies from './homePages/HomeMovies'
import TvShowMovies from './tvShowPages/tvShowMovies'
import FavoriteComponent from './favorites/favoriteComponent'
import EachBanner from './each/EachBanner'
import Footer from './components/Footer'
import Login from './pages/Login'

const AppContent = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const location = useLocation();
    
    // Don't show NavBar and Footer on login page
    const isLoginPage = location.pathname === '/login';

    return (
        <>
            {!isLoginPage && <NavBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
            <Routes>
                <Route path="/" element={<Home searchQuery={searchQuery} />} />
                <Route path="/login" element={<Login />} />
                <Route path="/movies" element={<Homemovies searchQuery={searchQuery} />} />
                <Route path="/tvshows" element={<TvShowMovies searchQuery={searchQuery} />} />
                <Route path="/favorites" element={<FavoriteComponent />} />
                <Route path="/:type/:id" element={<EachBanner />} />
            </Routes>
            {!isLoginPage && <Footer />}
        </>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    )
}
export default App
