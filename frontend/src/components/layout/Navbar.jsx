import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 border-b border-slate-800 bg-slate-950">
      
      <div className="text-2xl font-bold text-white">
        MentorMind AI
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="px-5 py-2 rounded-lg border border-slate-700 text-white hover:bg-slate-800 transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;