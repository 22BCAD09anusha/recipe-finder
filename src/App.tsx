import type { ReactElement } from "react";
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { auth, db } from "./firebase";

import { signOut } from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./pages/RecipeDetails";
import Profile from "./pages/profile";
import AdminRoute from "./components/AdminRoute";

type ProtectedRouteProps = {
  children: ReactElement;
};

function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  return auth.currentUser ? (
    children
  ) : (
    <Navigate to="/login" />
  );
}

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] =
    useState(false);

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot";

  useEffect(() => {
    const checkAdmin = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const snap = await getDoc(
          doc(db, "users", user.uid)
        );

        if (
          snap.exists() &&
          snap.data().role === "admin"
        ) {
          setIsAdmin(true);
        }
      } catch (error) {
        console.error(error);
      }
    };

    checkAdmin();
  }, []);

  const toggle = () => {
    document.body.classList.toggle(
      "dark"
    );
  };

  const logout = async () => {
    try {
      await signOut(auth);

      alert(
        "👋 Logged out successfully"
      );

      navigate("/login");
    } catch (error) {
      console.error(error);

      alert("❌ Logout failed");
    }
  };

  return (
    <>
      {!hideNavbar && (
        <div className="nav">
          <div className="logo">
            🍽 Recipe Finder
          </div>

          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <Link to="/home">
              Home
            </Link>

            <Link to="/favorites">
              ❤️ Favorites
            </Link>

            <Link to="/profile">
              👤 Profile
            </Link>

            {isAdmin && (
              <Link to="/admin">
                🛠 Admin
              </Link>
            )}

            <button
              className="btn"
              onClick={toggle}
            >
              🌙
            </button>

            <button
              className="btn"
              onClick={logout}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <Navigate to="/register" />
          }
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/forgot"
          element={<ForgotPassword />}
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/details"
          element={
            <ProtectedRoute>
              <RecipeDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route
          path="*"
          element={
            <Navigate to="/register" />
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;