import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="bg-purple-50 min-h-screen">

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-10 py-6">

         <h1
  className="text-6xl text-white tracking-wide"
  style={{ fontFamily: "'Dancing Script', cursive" }}
>
  Moonlight Journals
</h1>

          <div className="space-x-8 text-white font-medium">
            <Link to="/" className="hover:bg [#f1a1a80]">Home</Link>
            <Link to="/about" className="bg [#f1a1a80]">About</Link>
            <Link to="/contact" className="bg [#f1a1a80]">Contact</Link>
            <Link
              to="/login"
              className="bg-[#f1a1a8] px-5 py-2 rounded-full hover:bg-[#f1a1a8]"
            >
              Login
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero Section */}

      <section
        className="h-screen bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('\landing page 2.jpg')",
        }}
      >

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-10">

            <h1 className="text-5xl font-bold text-white leading-tight font-serif">
              Make Every <br />
              Stroy  Memorable
            </h1>

            <p className="text-white text-xl mt-8 max-w-xl">
              Discover Short stories, thoughtful reflections, and unforgettable adventures. Every page is a new journey waiting to be explored.
            </p>

            <div className="mt-10 flex gap-5">

              <Link
                to="/register"
                className="bg-[#f1a1a8] hover:bg-[#f1a1a8] px-8 py-4 rounded-lg text-Black text-lg"
              >
                Get Started
              </Link>

              <Link
                to="/home"
                className="border-2 border-white px-8 py-4 rounded-lg text-white hover:bg-white hover:text-black"
              >
                Explore Stories
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Categories */}

      <section className="py-20">

        <h2 className="text-4xl text-center font-bold text-[#f1a1a8] mb-14">
          Explore Categories
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-10">

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">❤️</div>
            <h3 className="text-2xl font-semibold text-Black">
              Romance
            </h3>
            <p className="mt-3 text-gray-600">
              Heartwarming love stories, unforgettable relationships, and emotional journeys.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="text-2xl font-semibold text-Black">
              Self Growth
            </h3>
            <p className="mt-3 text-gray-600">
              Discover inspiring stories, personal growth, life lessons, and becoming the best version of yourself.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🌌</div>
            <h3 className="text-2xl font-semibold text-Black">
              Mystery
            </h3>
            <p className="mt-3 text-gray-600">
               Solve thrilling mysteries filled with suspense, secrets, and unexpected twists.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">👻</div>
            <h3 className="text-2xl font-semibold text-Black">
              Horror
            </h3>
            <p className="mt-3 text-gray-600">
              Experience chilling tales, haunted places, and spine-tingling supernatural stories.
            </p>
          </div>

        </div>

      </section>

      {/* Quote */}

      <section className="bg-[#f1a1a8] text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-8">

          <h2 className="text-4xl font-serif">
            "Every journal holds a memory,
            every story touches a heart."
          </h2>

          <p className="mt-8 text-xl opacity-90">
            Welcome to Moonlight Journals 🌙
          </p>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-gray-900 text-white py-10">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between px-10">

          <div>

            <h2 className="text-3xl font-serif">
              Moonlight Journals
            </h2>

            <p className="mt-3 text-gray-400">
              Read • Write • Connect
            </p>

          </div>

          <div className="mt-8 md:mt-0">

            <p>Home</p>
            <p>About</p>
            <p>Contact</p>

          </div>

        </div>

        <p className="text-center mt-10 text-gray-500">
          © 2026 Moonlight Journals. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default LandingPage;