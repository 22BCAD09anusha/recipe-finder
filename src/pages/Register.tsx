import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";

type FormState = {
  name: string;
  username: string;
  age: string;
  gender: string;
  email: string;
  password: string;
  confirm: string;
};

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<FormState>({
    name: "",
    username: "",
    age: "",
    gender: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async () => {
    const {
      name,
      username,
      age,
      gender,
      email,
      password,
      confirm,
    } = form;

    if (
      !name ||
      !username ||
      !age ||
      !gender ||
      !email ||
      !password ||
      !confirm
    ) {
      alert("✨ Please fill all fields");
      return;
    }

    if (password.length < 8) {
      alert(
        "🔒 Password must be at least 8 characters"
      );
      return;
    }

    if (password !== confirm) {
      alert("❌ Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      const uid = userCredential.user.uid;

      await setDoc(doc(db, "users", uid), {
        name,
        username,
        age,
        gender,
        email,
        role: "user",
        createdAt: new Date(),
      });

      alert("🎉 Registration Successful");

      navigate("/login");
    } catch (error: any) {
      console.error(error);

      alert(
        error.message ||
          "❌ Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-title">✨</div>

        <h1 className="auth-head">
          Create Account
        </h1>

        <p className="auth-sub">
          Join Recipe Finder & start exploring
          recipes
        </p>

        <input
          name="name"
          className="auth-input"
          placeholder="👤 Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="username"
          className="auth-input"
          placeholder="🌸 Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          name="age"
          className="auth-input"
          placeholder="🎂 Age"
          value={form.age}
          onChange={handleChange}
        />

        <select
          name="gender"
          className="auth-select"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">
            ✨ Select Gender
          </option>
          <option>Female</option>
          <option>Male</option>
          <option>Other</option>
        </select>

        <input
          name="email"
          type="email"
          className="auth-input"
          placeholder="📧 Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          className="auth-input"
          placeholder="🔒 Password"
          value={form.password}
          onChange={handleChange}
        />

        <input
          name="confirm"
          type="password"
          className="auth-input"
          placeholder="💖 Confirm Password"
          value={form.confirm}
          onChange={handleChange}
        />

        <button
          className="auth-btn"
          onClick={register}
          disabled={loading}
        >
          {loading
            ? "Creating..."
            : "Create Account 🚀"}
        </button>

        <div className="auth-link">
          Already a customer?{" "}
          <Link to="/login">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;