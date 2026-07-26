import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

const INK = "#232323";
const MUTED = "#7C7A75";
const HAIR = "#E4E1D9";
const ACCENT = "#f1a1a8";
const PAGE_BG = "#FDFCFA";
const SERIF = "'Fraunces', Georgia, serif";
const SANS = "'Inter', sans-serif";

const FALLBACK_IMAGE = "/placeholder.jpg";

function HeartIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? ACCENT : "none"}>
      <path
        d="M12 20.5s-7.5-4.6-10-9.3C.4 8 2 4.5 5.5 4c2-.3 3.9.6 5 2.2C11.6 4.6 13.5 3.7 15.5 4 19 4.5 20.6 8 20 11.2c-2.5 4.7-8 9.3-8 9.3z"
        stroke={filled ? ACCENT : MUTED}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <circle cx="18" cy="5" r="2.6" stroke={MUTED} strokeWidth="1.6" />
      <circle cx="6" cy="12" r="2.6" stroke={MUTED} strokeWidth="1.6" />
      <circle cx="18" cy="19" r="2.6" stroke={MUTED} strokeWidth="1.6" />
      <path d="M8.3 10.7 15.7 6.6M8.3 13.3l7.4 4.1" stroke={MUTED} strokeWidth="1.6" />
    </svg>
  );
}

export default function Read() {
  const { id } = useParams();

  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeBusy, setLikeBusy] = useState(false);

  const [shareCount, setShareCount] = useState(0);
  const [shareBusy, setShareBusy] = useState(false);
  const [shareFeedback, setShareFeedback] = useState("");

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentBusy, setCommentBusy] = useState(false);
  const [commentError, setCommentError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStory() {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/stories/${id}`);
        if (!cancelled) {
          setStory(res.data);
          setLikeCount(res.data?.likes || 0);
          setShareCount(res.data?.shares || 0);
          setComments(res.data?.comments || []);
        }
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchStory();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function toggleLike() {
    if (likeBusy) return;
    setLikeBusy(true);
    const wasLiked = liked;
    try {
      const res = wasLiked
        ? await api.post(`/stories/${id}/unlike`)
        : await api.post(`/stories/${id}/like`);
      setLiked(!wasLiked);
      setLikeCount(res.data.likes);
    } catch (err) {
      console.error("Error updating like:", err);
    } finally {
      setLikeBusy(false);
    }
  }

  async function handleShare() {
    if (shareBusy) return;
    setShareBusy(true);
    setShareFeedback("");
    try {
      const res = await api.post(`/stories/${id}/share`);
      setShareCount(res.data.shares);

      const shareUrl = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: story?.title, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedback("Link copied!");
        setTimeout(() => setShareFeedback(""), 2000);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Error sharing story:", err);
      }
    } finally {
      setShareBusy(false);
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    const text = commentText.trim();
    if (!text || commentBusy) return;

    setCommentBusy(true);
    setCommentError(null);
    try {
      const res = await api.post(`/stories/${id}/comments`, { text });
      setComments(res.data.comments || []);
      setCommentText("");
    } catch (err) {
      setCommentError(err.response?.data?.message || err.message);
    } finally {
      setCommentBusy(false);
    }
  }

  if (loading) {
    return (
      <div style={{ background: PAGE_BG, color: INK, minHeight: "100vh", fontFamily: SANS }}>
        <div className="mx-auto px-6 pt-24 pb-20 text-center" style={{ maxWidth: "640px" }}>
          <p style={{ fontSize: "14px", color: MUTED }}>Loading story...</p>
        </div>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div style={{ background: PAGE_BG, color: INK, minHeight: "100vh", fontFamily: SANS }}>
        <div className="mx-auto px-6 pt-24 pb-20 text-center" style={{ maxWidth: "640px" }}>
          <h1 className="font-semibold mb-3" style={{ fontFamily: SERIF, fontSize: "24px" }}>
            Story not found
          </h1>
          <p style={{ fontSize: "14px", color: MUTED }} className="mb-6">
            {error ? `Couldn't load this story: ${error}` : "There's no story with that id."}
          </p>
          <Link
            to="/"
            className="inline-block font-semibold rounded transition-opacity hover:opacity-80"
            style={{
              background: ACCENT,
              color: INK,
              fontSize: "11.5px",
              letterSpacing: "0.12em",
              padding: "9px 26px",
            }}
          >
            BACK HOME
          </Link>
        </div>
      </div>
    );
  }

  // API stores content as one string with \n\n separating paragraphs
  const paragraphs = story.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div style={{ background: PAGE_BG, color: INK, minHeight: "100vh", fontFamily: SANS }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');`}</style>

      <div className="mx-auto px-6 pt-10 pb-20" style={{ maxWidth: "640px" }}>
        <Link
          to="/home"
          className="inline-block mb-6 transition-opacity hover:opacity-70"
          style={{ fontSize: "13px", color: MUTED }}
        >
          ← back
        </Link>

        <div
          className="relative w-full overflow-hidden rounded mb-6"
          style={{ paddingTop: "56%", background: "#EEE" }}
        >
          <img
            src={story.imageUrl || FALLBACK_IMAGE}
            alt={story.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <h1 className="font-semibold mb-2" style={{ fontFamily: SERIF, fontSize: "28px", lineHeight: 1.25 }}>
          {story.title}
        </h1>
        <p className="mb-6" style={{ fontSize: "13.5px", color: MUTED }}>
          {story.author}
        </p>

        <div className="flex items-center gap-5 pb-6 mb-6 border-b" style={{ borderColor: HAIR }}>
          <button
            onClick={toggleLike}
            disabled={likeBusy}
            className="flex items-center gap-2 transition-opacity hover:opacity-75 disabled:opacity-50"
            style={{ fontSize: "13.5px", color: liked ? ACCENT : MUTED, fontWeight: liked ? 600 : 400 }}
          >
            <HeartIcon filled={liked} />
            {likeCount}
          </button>

          <button
            onClick={handleShare}
            disabled={shareBusy}
            className="flex items-center gap-2 transition-opacity hover:opacity-75 disabled:opacity-50"
            style={{ fontSize: "13.5px", color: MUTED }}
          >
            <ShareIcon />
            {shareFeedback || `Share${shareCount ? ` (${shareCount})` : ""}`}
          </button>
        </div>

        <div style={{ fontSize: "15.5px", lineHeight: 1.8, color: INK }}>
          {paragraphs.map((para, i) => (
            <p key={i} className="mb-5">
              {para}
            </p>
          ))}
        </div>

        <div className="pt-8 mt-8 border-t" style={{ borderColor: HAIR }}>
          <h2 className="font-semibold mb-4" style={{ fontFamily: SERIF, fontSize: "19px" }}>
            Comments {comments.length > 0 && `(${comments.length})`}
          </h2>

          <form onSubmit={handleCommentSubmit} className="flex items-start gap-2 mb-6">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              disabled={commentBusy}
              className="flex-grow rounded px-3 py-2 outline-none"
              style={{
                fontSize: "14px",
                color: INK,
                border: `1px solid ${HAIR}`,
                background: "#fff",
              }}
            />
            <button
              type="submit"
              disabled={commentBusy || !commentText.trim()}
              className="font-semibold rounded transition-opacity hover:opacity-80 disabled:opacity-50"
              style={{
                background: ACCENT,
                color: INK,
                fontSize: "11.5px",
                letterSpacing: "0.08em",
                padding: "9px 20px",
              }}
            >
              POST
            </button>
          </form>

          {commentError && (
            <p className="mb-4" style={{ fontSize: "13px", color: ACCENT }}>
              {commentError}
            </p>
          )}

          {comments.length === 0 ? (
            <p style={{ fontSize: "14px", color: MUTED }}>Be the first to comment.</p>
          ) : (
            <div className="space-y-4">
              {[...comments].reverse().map((c, i) => (
                <div key={c._id || i} className="pb-4 border-b" style={{ borderColor: HAIR }}>
                  <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: INK }}>{c.text}</p>
                  <p className="mt-1" style={{ fontSize: "12px", color: MUTED }}>
                    {new Date(c.date).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}