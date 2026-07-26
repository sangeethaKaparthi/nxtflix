import { Link } from "react-router-dom";
import './Notfound.css'

const Notfound = () => {
    return (
        <div className="not-found-page">
          <div className="not-found-container">
            <h1 className="not-found-code">404</h1>

            <h2 className="not-found-heading">
                Page Not Found
            </h2>

            <p className="not-found-description">
                The page you are looking for does not exist or has been
                moved.
            </p>

            <Link to="/">
                <button className="not-found-button">
                Back to Home
                </button>
            </Link>
        </div>
    </div>
    )
}

export default Notfound