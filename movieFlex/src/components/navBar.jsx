import { FiSearch, FiBookmark, FiGrid } from "react-icons/fi";
import { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import '../all/NavBar.css';

const NavBar = ({ searchQuery, setSearchQuery }) => {
    const [scrolled, setScrolled] = useState(false);
    const [searchActive, setSearchActive] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Movies", path: "/movies" },
        { name: "TV shows", path: "/tvshows" },
        { name: "Live TV", path: "/livetv" },
        { name: "Subscriptions", path: "/subscriptions" },
        { name: "Store", path: "/store" },
        { name: "Favorites", path: "/favorites" },
    ];

    return (
        <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
            <div className="navbar-left">
                <Link to="/" className="navbar-logo">
                    <span className="prime">prime</span>
                    <span className="video"> video</span>
                </Link>
                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="navbar-right">
                <div className={`navbar-search ${searchActive ? "active" : ""}`}>
                    <FiSearch 
                        className="search-icon" 
                        onClick={() => setSearchActive(!searchActive)} 
                    />
                    {searchActive && (
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                            onBlur={() => !searchQuery && setSearchActive(false)}
                        />
                    )}
                </div>
                
                <FiGrid className="nav-icon" />
                <FiBookmark className="nav-icon" />
                
                {localStorage.getItem('user') ? (
                    <>
                        <img
                            className="profile-img"
                            src="https://m.media-amazon.com/images/G/02/atv/web/logo/profile/avatar_2x.png"
                            alt="profile"
                        />
                        <button className="join-prime-btn" onClick={() => { localStorage.removeItem('user'); window.location.reload(); }}>Sign Out</button>
                    </>
                ) : (
                    <Link to="/login" style={{ textDecoration: 'none' }}>
                        <button className="join-prime-btn">Sign In</button>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
