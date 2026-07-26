import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const INK = "#232323";
const MUTED = "#7C7A75";
const HAIR = "#E4E1D9";
const ACCENT = "#f1a1a8";
const PAGE_BG = "#f7f3f3";
const SERIF = "'Fraunces', Georgia, serif";
const SANS = "'Inter', sans-serif";

const CATEGORIES = ["Romance", "Self Growth", "Mystery", "Horror"];

const EMPTY_FORM = {
  title: "",
  author: "",
  content: "",
  category: CATEGORIES[0],
  imageUrl: "",
};

export default function Admin() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStories();
  }, []);

  async function fetchStories() {
    try {
      setLoading(true);
      const res = await api.get("/stories");
      setStories(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load stories");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/stories", form);
      setForm(EMPTY_FORM);
      await fetchStories();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add story");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this story?")) return;
    try {
      await api.delete(`/stories/${id}`);
      setStories((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete story");
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: `1px solid ${HAIR}`,
    fontSize: "14px",
    outline: "none",
  };

  return (
    <div style={{ background: PAGE_BG, color: INK, minHeight: "100vh", fontFamily: SANS }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');`}</style>
      <div className="mx-auto px-6 pt-10 pb-20" style={{ maxWidth: "780px" }}>
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-semibold" style={{ fontFamily: SERIF, fontSize: "26px" }}>
            Admin Panel
          </h1>
          <Link to="/home" style={{ fontSize: "13px", color: MUTED }}>
            ← back to home
          </Link>
        </div>

        {error && (
          <div
            className="mb-6 rounded-lg px-4 py-3 text-sm"
            style={{ background: "#fdecec", color: "#b3261e", border: "1px solid #f3c6c4" }}
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mb-12 p-6 rounded-lg"
          style={{ background: "#fff", border: `1px solid ${HAIR}` }}
        >
          <h2 className="font-semibold mb-4" style={{ fontFamily: SERIF, fontSize: "18px" }}>
            Add a story
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block mb-1" style={{ fontSize: "13px", color: MUTED }}>
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block mb-1" style={{ fontSize: "13px", color: MUTED }}>
                Author
              </label>
              <input
                name="author"
                value={form.author}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block mb-1" style={{ fontSize: "13px", color: MUTED }}>
                Category
              </label>
              <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1" style={{ fontSize: "13px", color: MUTED }}>
                Cover image URL (optional)
              </label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://..."
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block mb-1" style={{ fontSize: "13px", color: MUTED }}>
                Content
              </label>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                required
                rows={8}
                placeholder="Separate paragraphs with a blank line"
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="font-semibold rounded transition-opacity hover:opacity-80 disabled:opacity-60"
              style={{
                background: ACCENT,
                color: INK,
                fontSize: "13px",
                letterSpacing: "0.08em",
                padding: "11px 24px",
              }}
            >
              {submitting ? "Publishing..." : "Publish story"}
            </button>
          </div>
        </form>

        <h2 className="font-semibold mb-4" style={{ fontFamily: SERIF, fontSize: "18px" }}>
          Existing stories
        </h2>

        {loading && <p style={{ fontSize: "14px", color: MUTED }}>Loading...</p>}

        {!loading && stories.length === 0 && (
          <p style={{ fontSize: "14px", color: MUTED }}>No stories yet.</p>
        )}

        <div className="space-y-3">
          {stories.map((s) => (
            <div
              key={s._id}
              className="flex items-center justify-between p-4 rounded-lg"
              style={{ background: "#fff", border: `1px solid ${HAIR}` }}
            >
              <div>
                <p className="font-semibold" style={{ fontSize: "14.5px" }}>
                  {s.title}
                </p>
                <p style={{ fontSize: "12.5px", color: MUTED }}>
                  {s.author} · {s.category} · {s.likes || 0} likes · {s.shares || 0} shares
                </p>
              </div>
              <button
                onClick={() => handleDelete(s._id)}
                style={{ fontSize: "12.5px", color: "#b3261e" }}
                className="hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
