import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="title">JobBoard</div>

      {/* Links on right side */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
