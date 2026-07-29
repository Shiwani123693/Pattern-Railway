import "../index.css";
import "../Navbar.css";
import logo from "../assets/puzzle-2.jpg";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faGamepad } from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  return (
    <nav className="navbar bg-colour sticky-top navbar-expand-lg p-4 border-bottom shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          <img src={logo} style={{ height: 50 }} alt="Pattern Railway logo" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-3">
            <li className="nav-item">
              <Link className="nav-link nav-home-link d-flex align-items-center gap-2" to="/">
                <FontAwesomeIcon icon={faHouse} />
                <span>Home</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="play-game-btn d-flex align-items-center gap-2" to="/track-builder">
                <FontAwesomeIcon icon={faGamepad} />
                <span>Play Game</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;