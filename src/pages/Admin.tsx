import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";

type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  age: string;
  gender: string;
  role?: string;
};

function Admin() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "admin" | "user">("all");

  const [page, setPage] = useState(1);
  const pageSize = 6;

  // FETCH USERS
  const fetchUsers = async () => {
    setLoading(true);

    const snapshot = await getDocs(collection(db, "users"));

    const list = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as User[];

    setUsers(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // TOGGLE ROLE
  const toggleRole = async (user: User) => {
    const newRole = user.role === "admin" ? "user" : "admin";

    await updateDoc(doc(db, "users", user.id), {
      role: newRole,
    });

    fetchUsers();
  };

  // DELETE USER
  const deleteUser = async (id: string) => {
    const confirmDelete = window.confirm("Delete this user?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "users", id));
    fetchUsers();
  };

  // FILTER + SEARCH
  const filteredUsers = users
    .filter((u) => {
      if (filter === "admin") return u.role === "admin";
      if (filter === "user") return u.role !== "admin";
      return true;
    })
    .filter((u) =>
      `${u.name} ${u.username} ${u.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // PAGINATION
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  if (loading) {
    return (
      <h2 style={{ padding: 30 }}>⏳ Loading Admin Dashboard...</h2>
    );
  }

  return (
    <div style={{ padding: 30, maxWidth: 1200, margin: "auto" }}>
      <h1 style={{ marginBottom: 20 }}>🛠 Admin Dashboard</h1>

      {/* SEARCH + FILTER */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <input
          className="auth-input"
          placeholder="🔍 Search users..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ maxWidth: 300 }}
        />

        <select
          className="auth-select"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value as any);
            setPage(1);
          }}
        >
          <option value="all">All Users</option>
          <option value="admin">Admins</option>
          <option value="user">Users</option>
        </select>
      </div>

      {/* STATS CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 15,
          marginBottom: 25,
        }}
      >
        <div className="auth-card">
          <h3>👥 Total Users</h3>
          <h2>{users.length}</h2>
        </div>

        <div className="auth-card">
          <h3>🛠 Admins</h3>
          <h2>{users.filter((u) => u.role === "admin").length}</h2>
        </div>

        <div className="auth-card">
          <h3>🙋 Normal Users</h3>
          <h2>{users.filter((u) => u.role !== "admin").length}</h2>
        </div>
      </div>

      {/* USER GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: 15,
        }}
      >
        {paginatedUsers.map((user) => (
          <div key={user.id} className="auth-card">
            <h3>👤 {user.name}</h3>

            <p><b>Username:</b> {user.username}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Age:</b> {user.age}</p>
            <p><b>Gender:</b> {user.gender}</p>

            <span
              style={{
                display: "inline-block",
                marginTop: 10,
                padding: "5px 12px",
                borderRadius: 20,
                fontSize: 12,
                background: user.role === "admin" ? "#ffd700" : "#e0e0e0",
                fontWeight: "bold",
              }}
            >
              {user.role === "admin" ? "ADMIN" : "USER"}
            </span>

            {/* ACTION BUTTONS */}
            <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
              <button className="auth-btn" onClick={() => toggleRole(user)}>
                {user.role === "admin" ? "Remove Admin" : "Make Admin"}
              </button>

              <button
                className="auth-btn"
                style={{ background: "#111" }}
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div
        style={{
          marginTop: 25,
          display: "flex",
          justifyContent: "center",
          gap: 10,
          alignItems: "center",
        }}
      >
        <button
          className="auth-btn"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          ◀ Prev
        </button>

        <span>
          Page {page} / {totalPages || 1}
        </span>

        <button
          className="auth-btn"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default Admin;