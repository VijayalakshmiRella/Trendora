import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">Trendora</div>

      <input className="search" placeholder="Search fashion..." />

      <div className="nav-right">
        <button className="login-btn">Login</button>
        <span className="cart">🛒 Cart</span>
      </div>
    </header>
  );
}

export default Navbar;
