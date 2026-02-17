import { useIsLoggedIn } from "../context/IsLoggedIn";

function NavBar() {
  const { isLoggedIn, isSignUp, handleLogout, toggleForm } = useIsLoggedIn();
  return (
    <nav className="navbar">
      <div className="navbar-brand">Auth Context App</div>
      <div className="navbar-links">
        {!isLoggedIn && (
          <a href="#blank" className="active" onClick={toggleForm}>
            Sign Up
          </a>
        )}

        {!isSignUp && (
          <a href="#blank" className="active" onClick={toggleForm}>
            Login
          </a>
        )}

        {isLoggedIn && isSignUp && <LoggedInNav onClick={handleLogout} />}
      </div>
    </nav>
  );
}

function LoggedInNav({ onClick }) {
  return (
    <>
      <a href="#blank" className="active">
        Dashboard
      </a>
      <button className="logout-btn" onClick={onClick}>
        Logout
      </button>
    </>
  );
}

export default NavBar;
