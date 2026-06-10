import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./pages/RecipeDetails";

function App() {
  const toggle = () => {
    document.body.classList.toggle(
      "dark"
    );
  };

  return (
    <BrowserRouter>

      <div className="nav">

        <div className="logo">
          🍽 Recipe Finder
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems:
              "center",
          }}
        >
          <Link to="/">
            Home
          </Link>

          <Link
            to="/favorites"
          >
            ❤️
          </Link>

          <button
            className="btn"
            onClick={
              toggle
            }
          >
            🌙
          </button>
        </div>

      </div>

      <Routes>

        <Route
          path="/"
          element={
            <Home />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites />
          }
        />

        <Route
          path="/details"
          element={
            <RecipeDetails />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;