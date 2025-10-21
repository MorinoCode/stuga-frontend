import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/friends");
        // فرض می‌کنیم backend آرایه‌ای از کاربرها برمی‌گردونه مثل [{ name, userId }]
        setFriends(res || []);
      } catch (e) {
        console.error(e);
        setError("خطا در دریافت لیست کاربران 😕");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p style={{ color: "#ef4444" }}>{error}</p>;

  if (friends.length === 0)
    return <p>هیچ کاربری ثبت‌نام نکرده 😅</p>;

  return (
    <div className="card" style={{ maxWidth: 500, margin: "20px auto" }}>
      <h2> لیست بروبچ باحال</h2>
      <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
        {friends.map((f , index) => (
          <li
            key={index}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "8px 0",
              fontSize: "18px",
            }}
          >
            👤 {f.name || f.userId}
          </li>
        ))}
      </ul>
    </div>
  );
}
