import { Link } from 'react-router-dom'
import './Navbar.css'
import logo from "./../assets/logo.png"

function Navbar() {
    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                <h2>Vlog</h2>
                <img src={logo} alt="Logo" />
            </Link>

            <div className="nav-buttons">
                <Link to="/search" className="search-btn">
                    Search
                </Link>

                <Link to="/adauga-vlog" className="add-btn">
                    Adaugă Vlog
                </Link>

                <Link to="/profile" className="profile-btn">
                    Profil
                </Link>

                <Link to="/sign-in" className="login-btn">
                    Login
                </Link>

                <Link to="/sign-up" className="register-btn">
                    Register
                </Link>
            </div>

        </nav>
    )
}

export default Navbar