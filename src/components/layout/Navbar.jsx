import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaBaby, FaShoppingCart, FaUser, FaBars, FaTimes, FaSearch, FaSignOutAlt, FaBox, FaCog } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/boutique?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery("");
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/boutique", label: t("nav.shop") },
    { to: "/a-propos", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const currentLang = i18n.language?.startsWith("en") ? "en" : "fr";

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="container navbar-top-inner">
          <p>{t("nav.freeShipping")}</p>
          <div className="navbar-top-right">
            <p className="navbar-top-tagline">{t("nav.tagline")}</p>
            <div className="lang-switcher">
              <button
                className={`lang-btn ${currentLang === "fr" ? "active" : ""}`}
                onClick={() => i18n.changeLanguage("fr")}
              >
                FR
              </button>
              <span className="lang-sep">|</span>
              <button
                className={`lang-btn ${currentLang === "en" ? "active" : ""}`}
                onClick={() => i18n.changeLanguage("en")}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container navbar-main">
        <Link to="/" className="navbar-logo" onClick={() => setOpen(false)}>
          <span className="navbar-logo-icon">
            <FaBaby />
          </span>
          <span>
            Baby Essentials <strong>Hub</strong>
          </span>
        </Link>

        <nav className={`navbar-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions" ref={searchRef}>
          <button className="icon-btn" onClick={() => setSearchOpen((prev) => !prev)} aria-label={t("nav.search")}>
            {searchOpen ? <FaTimes /> : <FaSearch />}
          </button>

          {searchOpen && (
            <form className="navbar-search-form" onSubmit={handleSearch}>
              <input
                type="text"
                className="navbar-search-input"
                placeholder={t("nav.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </form>
          )}
          {isAuthenticated ? (
            <div className="user-menu-wrapper" ref={userMenuRef}>
              <button
                className="icon-btn"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-label={t("nav.account")}
                title={user?.name}
              >
                <FaUser />
              </button>
              {userMenuOpen && (
                <div className="user-menu-dropdown">
                  <div className="user-menu-header">{user?.name}</div>
                  <Link to="/mes-commandes" className="user-menu-item" onClick={() => setUserMenuOpen(false)}>
                    <FaBox /> {t("nav.myOrders")}
                  </Link>
                  {user?.role === "admin" && (
                    <Link to="/admin/commandes" className="user-menu-item" onClick={() => setUserMenuOpen(false)}>
                      <FaCog /> {t("nav.adminPanel")}
                    </Link>
                  )}
                  <hr className="user-menu-divider" />
                  <button
                    className="user-menu-item"
                    onClick={() => { logout(); navigate("/"); setUserMenuOpen(false); }}
                  >
                    <FaSignOutAlt /> {t("nav.logout")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/connexion" className="icon-btn" aria-label={t("nav.account")}>
              <FaUser />
            </Link>
          )}
          <Link to="/panier" className="icon-btn cart-btn" aria-label={t("nav.cart")}>
            <FaShoppingCart />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
          <button
            className="icon-btn menu-toggle"
            aria-label={t("nav.home")}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
