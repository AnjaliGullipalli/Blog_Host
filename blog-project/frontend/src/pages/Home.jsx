import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProfileBadge from "../components/ProfileBadge";
import api from "../api";

const CATEGORIES = [
  { id: "all", name: "All" },
  { id: "Romance", name: "Romance" },
  { id: "Self Growth", name: "Self Growth" },
  { id: "Mystery", name: "Mystery" },
  { id: "Horror", name: "Horror" },
];
const INK = "#232323";
const MUTED = "#7C7A75";
const HAIR = "#E4E1D9";
const ACCENT = "#f1a1a8";
const PAGE_BG = "#f7f3f3";
const SERIF = "'Fraunces', Georgia, serif";
const SANS = "'Inter', sans-serif";

const FALLBACK_IMAGE = "/placeholder.jpg"; // used when a story has no imageUrl

function Thumb({ src, alt }) {
  return (
    <div className="w-full h-80 rounded-lg bg-[#fafafa] overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
  );
}

function Card({ item }) {
  return (
    <div className="text-center">
      <Thumb src={item.imageUrl || FALLBACK_IMAGE} alt={item.title} />
      <h3 className="font-semibold mb-1" style={{ fontFamily: SERIF, fontSize: "16px", color: INK }}>
        {item.title}
      </h3>
      <p className="mb-4" style={{ fontSize: "13px", color: MUTED }}>
        {item.author}
      </p>
      <Link
        to={`/read/${item._id}`}
        className="inline-block font-semibold rounded transition-opacity hover:opacity-80"
        style={{
          background: ACCENT,
          color: INK,
          fontSize: "11.5px",
          letterSpacing: "0.12em",
          padding: "9px 26px",
        }}
      >
        READ
      </Link>
    </div>
  );
}

export default function Moonlightjournals() {
  const [active, setActive] = useState("all");
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStories() {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get("/stories");
        if (!cancelled) setStories(res.data);
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchStories();
    return () => {
      cancelled = true;
    };
  }, []);

  const list = stories.filter((i) => active === "all" || i.category === active);
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));

  return (
    <div style={{ background: PAGE_BG, color: INK, minHeight: "100vh", fontFamily: SANS }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');`}</style>
      <div className="mx-auto px-6 pb-20" style={{ maxWidth: "760px" }}>
        <div className="pt-9 pb-4">
          <div className="flex items-center justify-between">
            <div className="w-9" />
            <Link
          to="/home"
          className="inline-block mb-6 transition-opacity hover:opacity-70"
          style={{ fontSize: "13px", color: MUTED }}
        >
          ← back to home
        </Link>
            <div className="font-semibold text-center flex-1" style={{ fontFamily: SERIF, fontSize: "26px" }}>
              Moonlight Journals
            </div>
            <ProfileBadge />
          </div>
          <div className="flex justify-center mt-6 border-b" style={{ borderColor: HAIR }}>
            {CATEGORIES.map((c) => (
              <div
                key={c.id}
                onClick={() => setActive(c.id)}
                className="relative cursor-pointer whitespace-nowrap transition-colors"
                style={{
                  fontSize: "13.5px",
                  letterSpacing: "0.03em",
                  padding: "0 18px 14px",
                  color: active === c.id ? ACCENT : MUTED,
                  fontWeight: active === c.id ? 600 : 400,
                }}
              >
                {c.name}
                {active === c.id && (
                  <div
                    className="absolute left-0 right-0"
                    style={{ bottom: "-1px", height: "2px", background: ACCENT }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2">
          {loading && (
            <div className="text-center py-16" style={{ fontSize: "14px", color: MUTED }}>
              Loading stories...
            </div>
          )}
          {!loading && error && (
            <div className="text-center py-16" style={{ fontSize: "14px", color: MUTED }}>
              Couldn't load stories: {error}
            </div>
          )}
          {!loading && !error && rows.length === 0 && (
            <div className="text-center py-16" style={{ fontSize: "14px", color: MUTED }}>
              No pieces in this category yet.
            </div>
          )}
          {!loading &&
            !error &&
            rows.map((pair, idx) => (
              <div
                key={idx}
                className="grid grid-cols-2 gap-9 py-11 border-b last:border-b-0"
                style={{ borderColor: HAIR }}
              >
                {pair.map((item) => (
                  <Card key={item._id} item={item} />
                ))}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}