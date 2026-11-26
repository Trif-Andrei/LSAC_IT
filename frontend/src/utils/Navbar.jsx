import './Navbar.css'
import logo from "./../assets/logo.png"

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                <h2>Vlog</h2>
                <img src={logo} alt="Logo" />
            </div>

           <div className="nav-buttons">

                  <a href="/search" className="search-btn">
                    Search
                  </a>


                <a href="/login" className="login-btn">
                    Login
                </a>

                <a href="/register" className="register-btn">
                    Register
                </a>
            </div>

        </nav>
    )
}

export default Navbar