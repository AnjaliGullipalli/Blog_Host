import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, User as UserIcon } from "lucide-react";

const ACCENT = "#f1a1a8";
const INK = "#232323";
const MUTED = "#7C7A75";

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const initials = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2);
  return initials.toUpperCase();
}

export default function ProfileBadge() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setOpen(false);
    navigate("/login");
  };

  if (!user) {
    return (
      <Link
        to="/login"
        className="font-semibold rounded transition-opacity hover:opacity-80"
        style={{
          background: ACCENT,
          color: INK,
          fontSize: "11.5px",
          letterSpacing: "0.1em",
          padding: "9px 20px",
        }}
      >
        LOGIN
      </Link>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80"
      >
        {user.profileImage ? (
          <img
            src={user.profileImage}
            alt={user.username}
            className="w-9 h-9 rounded-full object-cover"
          />
        ) : (
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-semibold"
            style={{ background: ACCENT, color: INK, fontSize: "13px" }}
          >
            {getInitials(user.username)}
          </div>
        )}
        <span className="hidden sm:block text-sm font-medium" style={{ color: INK }}>
          {user.username}
        </span>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg overflow-hidden z-30"
          style={{ background: "#fff", border: "1px solid #E4E1D9" }}
        >
          <div className="px-4 py-3 border-b" style={{ borderColor: "#E4E1D9" }}>
            <p className="text-sm font-semibold truncate" style={{ color: INK }}>
              {user.username}
            </p>
            <p className="text-xs truncate" style={{ color: MUTED }}>
              {user.email}
            </p>
          </div>
          {user.isAdmin && (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition"
              style={{ color: INK }}
            >
              <UserIcon className="w-4 h-4" />
              Admin panel
            </Link>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition"
            style={{ color: INK }}
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
