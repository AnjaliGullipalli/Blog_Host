import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Moon, User, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

const API_BASE_URL = "/api";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    if (serverError) setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (form.password !== form.confirmPassword) {
      setServerError("Passwords do not match");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Your API expects "username" — adjust this mapping if your
          // backend field names differ from the form field names.
          username: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        // response had no JSON body
      }

      if (!response.ok) {
        const message =
          data?.message ||
          data?.error ||
          `Registration failed (status ${response.status})`;
        throw new Error(message);
      }

      // Optional: persist token if your API returns one
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      // Redirect to login (or dashboard, if you auto-login on register)
      navigate("/login");
    } catch (err) {
      setServerError(
        err.message === "Failed to fetch"
          ? "Could not reach the server. Please check your connection."
          : err.message
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div
        className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/landing page 2.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40"></div>

        <div className="relative z-10 max-w-md px-12 text-center">
          <Moon className="w-14 h-14 text-[#f1a1a8] mx-auto mb-8" strokeWidth={1.5} />
          <h2 className="text-4xl font-serif text-white leading-snug">
            Every story <br /> begins here.
          </h2>
          <p className="mt-6 text-[#f1a1a8] text-lg">
            Join a cozy space where every page feels like home.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 mb-10">
            <Moon className="w-7 h-7 text-[#f1a1a8]" />
            <span className="text-2xl font-brand font-bold text-[#f1a1a8]">
              Moonlight Journals
            </span>
          </Link>

          <h1 className="text-3xl font-bold font-serif text-[#f1a1a8]">Create your account</h1>
          <p className="mt-2 text-gray-500">Start writing your story tonight.</p>

          {serverError && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition disabled:bg-gray-50 disabled:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition disabled:bg-gray-50 disabled:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  minLength={8}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-11 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition disabled:bg-gray-50 disabled:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  required
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-11 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition disabled:bg-gray-50 disabled:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {form.confirmPassword && form.password !== form.confirmPassword && (
                <p className="mt-1.5 text-sm text-red-500">Passwords don't match</p>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-sm text-gray-600">
              <input
                type="checkbox"
                name="agree"
                required
                checked={form.agree}
                onChange={handleChange}
                disabled={isSubmitting}
                className="mt-0.5 rounded border-gray-300 text-[#f1a1a8] focus:ring-[#f1a1a8]"
              />
              I agree to the Terms of Service and Privacy Policy
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#f1a1a8] hover:bg-[#e28a91] text-white font-medium py-3 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-8 text-center text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-[#f1a1a8] font-medium hover:text-[#f1a1a8]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;