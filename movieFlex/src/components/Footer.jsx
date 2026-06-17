import { Link } from 'react-router-dom';
import '../all/Footer.css';

const Footer = () => {
    return (
        <footer className="prime-footer">
            <div className="footer-logo">
                <span style={{color: '#1399FF'}}>movie</span>Flex
            </div>
            <div className="footer-links">
                <Link to="/">Terms and Privacy Notice</Link>
                <Link to="/">Send us feedback</Link>
                <Link to="/">Help</Link>
            </div>
            <div className="footer-copyright">
                © 2026 Prime Video. Data provided by TMDB.
            </div>
        </footer>
    );
};

export default Footer;
