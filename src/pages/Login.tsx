import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { auth, db } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("✨ Fill all fields");
      return;
    }

    setLoading(true);

    try {
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const uid = userCredential.user.uid;

      let name = "User";

      try {
        const snap = await getDoc(
          doc(db, "users", uid)
        );

        if (snap.exists()) {
          const data = snap.data();
          name = data.name || "User";
        }
      } catch (err) {
        console.log("Profile fetch failed", err);
      }

      alert(`🎉 Welcome Back ${name}`);

      navigate("/home");
    } catch (error) {
      console.error(error);
      alert("❌ Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-title">💖</div>

        <h1 className="auth-head">Welcome Back</h1>

        <p className="auth-sub">
          Login to continue your recipe journey
        </p>

        <input
          type="email"
          placeholder="📧 Email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="🔒 Password"
          className="auth-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="auth-btn"
          onClick={login}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login 🚀"}
        </button>

        <div
          style={{
            textAlign: "right",
            marginTop: "10px",
          }}
        >
          <Link
            to="/forgot"
            style={{ color: "#ff4b8a" }}
          >
            Forgot Password?
          </Link>
        </div>

        <div className="auth-link">
          New customer?{" "}
          <Link to="/register">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;