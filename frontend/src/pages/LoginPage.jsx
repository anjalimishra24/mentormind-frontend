import { useState } from "react";

import { loginUser } from "../services/authService";

import { useNavigate, Link } from "react-router-dom";


function LoginPage() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = await loginUser(formData);

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert("Login successful 🚀");

      navigate("/chat");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login failed"
      );

    }
  };



  return (

    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white flex items-center justify-center px-4">

      {/* MAIN GALAXY GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-600/20 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-[140px] rounded-full"></div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.15),transparent_30%)]"></div>



      {/* STARS */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full opacity-70 animate-pulse"></div>

      <div className="absolute top-40 right-40 w-1 h-1 bg-violet-300 rounded-full animate-ping"></div>

      <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

      <div className="absolute top-1/2 right-20 w-1 h-1 bg-white rounded-full animate-ping"></div>

      <div className="absolute bottom-20 right-1/4 w-2 h-2 bg-violet-400 rounded-full animate-pulse"></div>

      <div className="absolute top-1/4 left-1/2 w-1 h-1 bg-white rounded-full animate-ping"></div>

      <div className="absolute bottom-1/4 left-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>



      {/* MOON GLOW */}
      <div className="absolute top-24 left-24 w-40 h-40 bg-violet-400/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-20 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl"></div>



      {/* LOGIN CARD */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl"
      >

        <h1 className="text-4xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Login to continue your AI journey.
        </p>



        <div className="mb-5">

          <label className="block mb-2 text-sm">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 outline-none focus:border-violet-500"
            required
          />

        </div>



        <div className="mb-6">

          <label className="block mb-2 text-sm">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 outline-none focus:border-violet-500"
            required
          />

        </div>



        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition font-semibold shadow-lg shadow-violet-500/30"
        >
          Login
        </button>



        <button
          type="button"
          className="w-full mt-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
        >
          Continue with Google
        </button>



        {/* SIGNUP LINK */}
        <p className="text-center text-slate-400 mt-6">

          Don’t have an account?{" "}

          <Link
            to="/signup"
            className="text-violet-400 hover:text-violet-300 font-medium"
          >
            Create Account
          </Link>

        </p>

      </form>

    </div>
  );
}

export default LoginPage;