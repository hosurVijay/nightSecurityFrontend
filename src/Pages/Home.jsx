import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../store/authSlice";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.userData);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/api/v1/user/logout", {
        method: "POST",
        credentials: "include",
      });
      dispatch(logout());
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  useEffect(() => {
    const fetchUserAndStats = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3000/api/v1/user/get-current-user`,
          {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
          }
        );
        const data = await response.json();

        if (response.ok && data?.data?.user) {
          const userData = data.data.user;
          dispatch(login(userData));
          setImages(userData.images || []);
        } else {
          dispatch(logout());
        }
      } catch (error) {
        console.error(error);
        setError("Something went wrong while loading user profile.");
        dispatch(logout());
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndStats();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-6 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-700">
          Night Security Dashboard 🏠
        </h1>

        {authStatus ? (
          <div className="flex gap-4 items-center">
            <p className="text-gray-700 font-medium">
              Welcome,{" "}
              <span className="text-indigo-700">{userData?.username}</span>
            </p>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
            >
              🔒 Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link
              to="/login"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition"
            >
              🔐 Login
            </Link>
            <Link
              to="/signup"
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition"
            >
              📝 Signup
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl bg-white rounded-xl shadow-lg p-6">
        {loading ? (
          <p className="text-gray-600 text-center">Loading images...</p>
        ) : error ? (
          <p className="text-red-600 text-center">{error}</p>
        ) : authStatus && images.length > 0 ? (
          <>
            <h2 className="text-2xl font-bold text-indigo-700 mb-4">
              Captured Images 📸
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {images
                .slice()
                .reverse()
                .map((img, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition"
                  >
                    <img
                      src={img.url}
                      alt={`Captured ${index + 1}`}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-3 text-sm text-gray-700">
                      <p>
                        <strong>Captured At:</strong>{" "}
                        {new Date(img.capturedAt).toLocaleString()}
                      </p>
                      <p>
                        <strong>Alert Sent:</strong>{" "}
                        {img.alertSent ? (
                          <span className="text-green-600">Yes ✅</span>
                        ) : (
                          <span className="text-green-500">Yes ✅</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </>
        ) : authStatus && images.length === 0 ? (
          <p className="text-center text-gray-600">
            No images captured yet. 📷
          </p>
        ) : (
          <p className="text-center text-gray-600">
            Please login to view captured images.
          </p>
        )}
      </main>
    </div>
  );
}
