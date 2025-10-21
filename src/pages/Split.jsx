import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export default function Split() {
  const { user } = useAuth(); // کاربر لاگین‌شده
  const [users, setUsers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  // -----------------------------
  // محاسبه مجموع خرج هر کاربر
  // -----------------------------
  const totals = useMemo(() => {
    const t = {};
    users.forEach((u) => (t[u.userId] = 0));
    expenses.forEach((e) => {
      const uid = e.userId?.toLowerCase();
      t[uid] = (t[uid] || 0) + Number(e.amount || 0);
    });
    return t;
  }, [expenses, users]);

  // -----------------------------
  // محاسبه کل هزینه‌ها
  // -----------------------------
  const grandTotal = useMemo(
    () => Object.values(totals).reduce((a, b) => a + b, 0),
    [totals]
  );

  // -----------------------------
  // بارگذاری داده‌ها
  // -----------------------------
  useEffect(() => {
    (async () => {
      try {
        // ✅ حالا از /users استفاده می‌کنیم تا همه کاربران DynamoDB را بگیریم
        const [usersList, allExpenses] = await Promise.all([
          api.get("/users"),
          api.get("/expenses"),
        ]);

        // حذف کاربران تکراری
        const normalizedUsers = (usersList || []).map((u) => ({
          userId: (u.userId || "").toLowerCase(),
          name: u.name?.trim(),
        }));

        const uniqueUsers = Object.values(
          normalizedUsers.reduce((acc, cur) => {
            acc[cur.userId] = cur;
            return acc;
          }, {})
        );

        setUsers(uniqueUsers);
        setExpenses(allExpenses || []);
      } catch (err) {
        console.error("Error loading data:", err);
      }
    })();
  }, []);

  // -----------------------------
  // افزودن هزینه جدید توسط کاربر فعلی
  // -----------------------------
  async function addExpense() {
    if (!user || !amount) return;

    const payload = {
      userId: user.userId.toLowerCase(),
      amount: Number(amount),
      note,
    };

    const tempExpense = {
      ...payload,
      expenseId: "tmp-" + Date.now(),
      createdAt: new Date().toISOString(),
    };

    // اضافه کردن موقت برای نمایش فوری
    setExpenses((x) => [tempExpense, ...x]);
    setAmount("");
    setNote("");

    try {
      await api.post("/expenses", payload);
      const updated = await api.get("/expenses");
      setExpenses(updated || []);
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  }

  // -----------------------------
  // نمایش صفحه
  // -----------------------------
  return (
    <div className="grid" style={{ gap: 16 }}>
      {/* لیست هزینه‌ها برای هر کاربر */}
      <div className="card">
        <h2>وضعیت خرج‌ها</h2>
        {users.map((u) => {
          const userExpenses = expenses.filter(
            (e) => e.userId?.toLowerCase() === u.userId
          );
          const total = totals[u.userId] || 0;

          return (
            <div
              key={u.userId}
              className="user-card"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 8,
                padding: 12,
                marginBottom: 8,
              }}
            >
              <strong style={{ color: "white", fontSize: "1.1em" }}>
                {u.name}
              </strong>

              {userExpenses.length ? (
                <ul style={{ margin: "8px 0", paddingLeft: 18 }}>
                  {userExpenses.map((e) => (
                    <li key={e.expenseId}>
                      {e.note || "بدون توضیح"} — 💰 {e.amount} kr
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: "#aaa" }}>هیچ هزینه‌ای ثبت نشده</p>
              )}

              <p style={{ marginTop: 6 }}>
                <strong>جمع خرج‌ها:</strong> {total.toFixed(2)} kr
              </p>
            </div>
          );
        })}
      </div>

      {/* افزودن هزینه جدید */}
      <div className="card">
        <h3>افزودن هزینه من</h3>
        <p>کاربر فعلی: {user?.name || "-"}</p>
        <div className="grid">
          <label>
            مبلغ (کرون)
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="مثلاً 200"
            />
          </label>

          <label>
            توضیحات
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثلاً خرید از ICA"
            />
          </label>

          <button className="btn btn-accent" onClick={addExpense}>
            ثبت هزینه من
          </button>
        </div>
      </div>

      {/* خلاصه کل */}
      <div className="card">
        <h3>خلاصه کلی</h3>
        <p>
          <strong>کل هزینه‌ها:</strong> {grandTotal.toFixed(2)} kr
        </p>
      </div>
    </div>
  );
}
