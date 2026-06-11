import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";

type UserData = {
  name: string;
  username: string;
  age: string;
  gender: string;
  email: string;
};

const emptyData: UserData = {
  name: "",
  username: "",
  age: "",
  gender: "",
  email: "",
};

function Profile() {
  const [userData, setUserData] = useState<UserData>(emptyData);
  const [originalData, setOriginalData] = useState<UserData>(emptyData);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState("");

  // FETCH USER DATA
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user: User | null) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, "users", user.uid));

        if (snap.exists()) {
          const data = snap.data() as UserData;
          setUserData(data);
          setOriginalData(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SAVE PROFILE
  const saveProfile = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await updateDoc(doc(db, "users", user.uid), {
        name: userData.name,
        username: userData.username,
        age: userData.age,
        gender: userData.gender,
      });

      setOriginalData(userData);
      setEditing(false);

      setToast("✅ Profile updated successfully");
      setTimeout(() => setToast(""), 2000);
    } catch (err) {
      console.error(err);
      setToast("❌ Update failed");
      setTimeout(() => setToast(""), 2000);
    }
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setUserData(originalData);
    setEditing(false);
  };

  if (loading) {
    return <h2 style={{ padding: 40 }}>Loading Profile...</h2>;
  }

  // FIRST LETTER AVATAR
  const avatarLetter = userData.name
    ? userData.name.charAt(0).toUpperCase()
    : "U";

  return (
    <div style={{ padding: 40, maxWidth: 700, margin: "auto" }}>

      {/* TOAST */}
      {toast && <div className="toast">{toast}</div>}

      <div className="auth-card">

        <h1 style={{ textAlign: "center" }}>👤 My Profile</h1>

        {/* DEFAULT AVATAR */}
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#ff4b8a,#ffcc70)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: "bold",
              color: "white",
              margin: "auto",
            }}
          >
            {avatarLetter}
          </div>

          <h2 style={{ marginTop: 10 }}>
            {userData.name || "No Name"}
          </h2>
        </div>

        {/* VIEW MODE */}
        {!editing && (
          <>
            <p><strong>Name:</strong> {userData.name}</p>
            <p><strong>Username:</strong> {userData.username}</p>
            <p><strong>Age:</strong> {userData.age}</p>
            <p><strong>Gender:</strong> {userData.gender}</p>
            <p><strong>Email:</strong> {userData.email}</p>

            <button
              className="auth-btn"
              onClick={() => setEditing(true)}
            >
              ✏️ Edit Profile
            </button>
          </>
        )}

        {/* EDIT MODE */}
        {editing && (
          <>
            <input
              className="auth-input"
              name="name"
              value={userData.name}
              onChange={handleChange}
              placeholder="Name"
            />

            <input
              className="auth-input"
              name="username"
              value={userData.username}
              onChange={handleChange}
              placeholder="Username"
            />

            <input
              className="auth-input"
              name="age"
              value={userData.age}
              onChange={handleChange}
              placeholder="Age"
            />

            <select
              className="auth-select"
              name="gender"
              value={userData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>

            {/* EMAIL READ ONLY */}
            <input
              className="auth-input"
              value={userData.email}
              disabled
            />

            {/* BUTTONS */}
            <div style={{ display: "flex", gap: 10 }}>
              <button className="auth-btn" onClick={saveProfile}>
                💾 Save
              </button>

              <button
                className="auth-btn"
                style={{ background: "#333" }}
                onClick={cancelEdit}
              >
                ❌ Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;