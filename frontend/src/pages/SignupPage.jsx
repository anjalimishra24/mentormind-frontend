import { useState } from "react";

import { signupUser } from "../services/authService";

import { useNavigate, Link } from "react-router-dom";


function SignupPage() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

      const data = await signupUser(formData);

      alert("Signup successful 🚀");

      localStorage.setItem(
        "token",
        data.token
      );

      navigate("/login");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Signup failed"
      );

    }
  };



  return (

    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white flex items-center justify-center px-4">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.15),transparent_30%)]"></div>



      {/* BIG LEFT MOON */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-violet-600/30 rounded-full blur-[140px]"></div>

      <div className="absolute top-20 left-16 w-52 h-52 bg-violet-400/40 rounded-full blur-[90px]"></div>



      {/* BIG RIGHT MOON */}
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-blue-500/25 rounded-full blur-[160px]"></div>

      <div className="absolute bottom-20 right-20 w-60 h-60 bg-blue-400/30 rounded-full blur-[100px]"></div>



      {/* STARS */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full opacity-80 animate-pulse"></div>

      <div className="absolute top-40 right-40 w-1 h-1 bg-violet-300 rounded-full animate-ping"></div>

      <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

      <div className="absolute top-1/2 right-20 w-1 h-1 bg-white rounded-full animate-ping"></div>

      <div className="absolute bottom-20 right-1/4 w-2 h-2 bg-violet-400 rounded-full animate-pulse"></div>

      <div className="absolute top-1/4 left-1/2 w-1 h-1 bg-white rounded-full animate-ping"></div>

      <div className="absolute bottom-1/4 left-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>

      <div className="absolute top-32 left-[30%] w-1 h-1 bg-white rounded-full animate-pulse"></div>

      <div className="absolute bottom-40 right-[35%] w-2 h-2 bg-violet-300 rounded-full animate-ping"></div>



      {/* SIGNUP CARD */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl"
      >

        <h1 className="text-5xl font-bold text-center mb-3">
          Create Account
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Start your AI interview preparation journey.
        </p>



        <div className="mb-5">

          <label className="block mb-2 text-sm">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 outline-none focus:border-violet-500"
            required
          />

        </div>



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
            placeholder="Create password"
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
          Create Account
        </button>



        {/* LOGIN LINK */}
        <p className="text-center text-slate-400 mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-violet-400 hover:text-violet-300 font-medium"
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
}

export default SignupPage;