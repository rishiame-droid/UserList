import { useState, useEffect } from "react";

const PAGE_SIZE = 4;

function highlight(text, query) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark style={{ backgroundColor: "#fff176", borderRadius: 3 }}>
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [query]);

  const filtered = users.filter(
    (user) =>
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "0 auto" }}>
      <h2>Users</h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          marginBottom: 16,
          fontSize: 14,
          border: "1px solid #ccc",
          borderRadius: 6,
          boxSizing: "border-box",
        }}
      />

      {paginated.length === 0 ? (
        <p style={{ color: "#888" }}>No users match "{query}"</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {paginated.map((user) => (
              <li
                key={user.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: 8,
                  padding: "12px 16px",
                  marginBottom: 10,
                }}
              >
                <strong>{highlight(user.name, query)}</strong>
                <div style={{ color: "#555", fontSize: 14 }}>
                  {highlight(user.email, query)}
                </div>
                <div style={{ color: "#888", fontSize: 13 }}>
                  {user.company.name}
                </div>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              style={{ padding: "6px 14px", cursor: "pointer" }}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontWeight: p === page ? "bold" : "normal",
                  background: p === page ? "#4f46e5" : "#fff",
                  color: p === page ? "#fff" : "#000",
                  border: "1px solid #ccc",
                  borderRadius: 4,
                }}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === totalPages}
              style={{ padding: "6px 14px", cursor: "pointer" }}
            >
              Next
            </button>

            <span style={{ marginLeft: "auto", color: "#888", fontSize: 13 }}>
              {filtered.length} result{filtered.length !== 1 && "s"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
