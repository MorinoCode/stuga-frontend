import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import stugaIMG from "../assets/stugaImg.png";

export default function Home() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const n = await api.get("/notes");
        setNotes(n || ["هیچکس نظر نداده"]);
      } catch (e) {}
      setLoading(false);
    })();
  }, []);

  async function addNote() {
    if (!text) return;
    const payload = { userId: user.userId, text };
    // optimistic UI
    const temp = {
      ...payload,
      id: "tmp-" + Date.now(),
      createdAt: new Date().toISOString(),
      avatarUrl: user.avatarUrl,
      name: user.name,
    };
    setNotes((x) => [temp, ...x]);
    setText("");
    try {
      await api.post("/notes", payload);
      const n = await api.get("/notes");
      setNotes(n || []);
    } catch (e) {}
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <img
          src={stugaIMG}
          alt="Stuga"
          style={{
            width: "100%",
            borderRadius: 12,
            objectFit: "cover",
            maxHeight: 340,
          }}
        />
        <div style={{ marginTop: 12 }}>
          <h2>به استوگا خوش آمدید</h2>
          <p>
            اینجا می‌توانید برنامه‌های آخر هفته را مدیریت کنید و خرج‌ها را با هم
            تقسیم کنیم.
          </p>
        </div>
      </div>

      <div className="card">
        <h3>یادداشت‌ها</h3>
        <div className="grid">
          <textarea
            rows="3"
            placeholder="یادداشت خود را بنویسید..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="row" style={{ justifyContent: "space-between" }}>
            <button
              className="btn"
              onClick={() => {
                setText("");
              }}
            >
              پاک کردن
            </button>
            <button
              className="btn btn-accent"
              onClick={addNote}
              disabled={!user}
            >
              افزودن
            </button>
          </div>
          <div>
            {loading ? (
              <p>در حال بارگذاری...</p>
            ) : (
              notes.map((n) => (
                <div
                  key={
                    n.id || n.noteId || n.createdAt || n.userId + Math.random()
                  }
                  className="user-card"
                  style={{ marginTop: 8 }}
                >
                  <div className="row">
                    <span style={{fontSize:'25px'}}>😊</span>
                    
                    <div>
                      <strong style={{color: 'white'}}>{n.name || n.userId}</strong>
                      <br />
                     
                    </div>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <p>{n.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
