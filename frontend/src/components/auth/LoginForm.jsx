import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

function LoginForm() {
  return (
    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-[0_0_80px_rgba(139,92,246,0.25)]">

      <h1 className="text-5xl font-bold text-white text-center">
        Welcome Back
      </h1>

      <p className="text-slate-300 text-center mt-4 text-lg">
        Login to continue your AI interview journey.
      </p>

      <form className="mt-10 flex flex-col gap-6">

        <div>
          <label className="text-slate-200 text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-2 px-5 py-4 rounded-2xl bg-black/30 border border-white/10 text-white outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40 transition"
          />
        </div>

        <div>
          <label className="text-slate-200 text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mt-2 px-5 py-4 rounded-2xl bg-black/30 border border-white/10 text-white outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40 transition"
          />
        </div>

        <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-500 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] text-white font-semibold text-lg transition duration-300">
          Login
        </button>

      </form>

      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-[1px] bg-white/10"></div>

        <span className="text-slate-400 text-sm">
          OR
        </span>

        <div className="flex-1 h-[1px] bg-white/10"></div>
      </div>

      <button className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-white/10 bg-black/20 hover:bg-white/10 transition text-white font-medium">

        <FcGoogle size={24} />

        Continue with Google

      </button>

      <p className="text-slate-400 text-center mt-8">
        Don’t have an account?{" "}

        <Link
          to="/signup"
          className="text-violet-400 hover:text-violet-300 font-medium"
        >
          Sign Up
        </Link>
      </p>

    </div>
  );
}

export default LoginForm;