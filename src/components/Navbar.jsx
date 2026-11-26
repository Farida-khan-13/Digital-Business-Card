
function Navbar({ dark, setDark }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <span className="logo-icon">C</span>
        cardcraft<span className="dot">.</span>
      </a>

      <div className="nav-right">
        <a href="#create">Create Card</a>

        <button
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? "☀ Light" : "☾ Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
