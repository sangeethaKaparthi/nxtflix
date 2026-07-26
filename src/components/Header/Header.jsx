import { Link, useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useWatchLater } from "../../context/WatchLaterContext";
import "./Header.css"

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { watchLater } = useWatchLater();
    const onClickLogout = () => {
      Cookies.remove("jwt_token");

      navigate("/login", {
        replace: true,
      });
    };
    return (
        <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          NXTFLIX
        </Link>

        <nav className="nav-links">
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
          >
            Home
          </Link>

          <Link
            to="/watch-later"
            className={location.pathname === "/watch-later" ? "active" : ""}
          >
            Watch Later
            {watchLater.length > 0 && (
              <span className="watch-count">
              {watchLater.length}
              </span>
            )}
          </Link>

          <button type="button" className="logout-btn" onClick={onClickLogout}>
            Logout
          </button>
        </nav>
      </div>
    </header>

    )
}

export default Header