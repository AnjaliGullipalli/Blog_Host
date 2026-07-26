import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Moon, Mail, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "/api/login",
        {
          email: form.email,
          password: form.password,
        }
      );

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      // Save User Details
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert(response.data.message);

      navigate("/home");

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Unable to connect to server.");
      }
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left Panel */}

      <div
        className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/landing page 2.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40"></div>

        <div className="relative z-10 max-w-md px-12 text-center">
          <Moon
            className="w-14 h-14 text-[#f1a1a8] mx-auto mb-8"
            strokeWidth={1.5}
          />

          <h2 className="text-4xl font-serif text-white leading-snug">
            "Every journal holds a memory,
            every story touches a heart."
          </h2>

          <p className="mt-6 text-[#f1a1a8] text-lg">
            Welcome back to Moonlight Journals 🌙
          </p>
        </div>
      </div>

      {/* Right Panel */}

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">

        <div className="w-full max-w-md">

          <Link to="/" className="inline-flex items-center gap-2 mb-10">

            <Moon className="w-7 h-7 text-[#f1a1a8]" />

            <span className="text-2xl font-brand font-bold text-[#f1a1a8]">
              Moonlight Journals
            </span>

          </Link>

          <h1 className="text-3xl font-bold font-serif text-[#f1a1a8]">
            Sign in
          </h1>

          <p className="mt-2 text-gray-500">
            Pick up your journal where you left off.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* Email */}

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email Address
              </label>

              <div className="relative">

                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition"
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <div className="flex justify-between items-center mb-1.5">

                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-[#f1a1a8]"
                >
                  Forgot password?
                </Link>

              </div>

              <div className="relative">

                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-lg border border-gray-200 focus:border-[#f1a1a8] focus:ring-2 focus:ring-[#f1a1a8]/30 outline-none transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>

              </div>

            </div>

            {/* Button */}

            <button
              type="submit"
              className="w-full bg-[#f1a1a8] hover:bg-[#e28a91] text-white font-medium py-3 rounded-lg transition"
            >
              Sign In
            </button>

          </form>

          <p className="mt-8 text-center text-gray-500">

            New to Moonlight Journals?{" "}

            <Link
              to="/register"
              className="text-[#f1a1a8] font-medium"
            >
              Create an account
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;