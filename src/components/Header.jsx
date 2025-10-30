import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const { status: isLoggedIn, userData } = useSelector((state) => state.auth);

  return (
    <header className="shadow-md bg-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            Night Security.
          </Link>
          {isLoggedIn && (
            <span className="text-sm text-gray-600">
              Hi, {userData?.username}
            </span>
          )}
        </div>

        <div className="flex gap-4 items-center">
          {isLoggedIn ? (
            <>
              <Link to="/" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>
              <Link to="/logout" className="text-gray-700 hover:text-red-600">
                Logout
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600">
                Login
              </Link>
              <Link to="/signup" className="text-gray-700 hover:text-blue-600">
                Sign Up
              </Link>
            </>
          )}
          <Link to="/contact-us" className="text-gray-700 hover:text-blue-600">
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
