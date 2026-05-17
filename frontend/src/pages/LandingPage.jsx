import Navbar from "../components/layout/Navbar";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function LandingPage() {

  const navigate = useNavigate();

  return (

    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#020617] to-black" />

      {/* GLOW EFFECTS */}

      <div className="absolute top-[-200px] left-[-150px] w-[450px] h-[450px] bg-violet-700 opacity-20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-180px] right-[-120px] w-[400px] h-[400px] bg-blue-700 opacity-10 blur-[140px] rounded-full" />

      {/* PLANET */}

      <div className="absolute top-24 right-16 w-40 h-40 rounded-full bg-gradient-to-br from-slate-100 via-violet-300 to-slate-900 opacity-30 blur-sm shadow-[0_0_100px_rgba(255,255,255,0.12)]" />

      {/* STARS */}

      <div className="absolute top-20 left-32 w-2 h-2 bg-white rounded-full shadow-[0_0_15px_white]" />

      <div className="absolute top-52 left-[45%] w-1.5 h-1.5 bg-violet-300 rounded-full shadow-[0_0_10px_violet]" />

      <div className="absolute bottom-24 right-24 w-2 h-2 bg-white rounded-full shadow-[0_0_15px_white]" />

      {/* CONTENT */}

      <div className="relative z-10">

        <Navbar />

        {/* HERO */}

        <section className="flex flex-col items-center justify-center text-center px-6 pt-28 pb-24">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-violet-600/10 border border-violet-500/20 text-violet-300 px-5 py-2 rounded-full text-sm backdrop-blur-xl"
          >

            AI Powered Career Intelligence

          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="mt-8 text-5xl md:text-7xl font-bold leading-tight max-w-6xl"
          >

            Adaptive AI Interview
            <span className="bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
              {" "}Learning Platform
            </span>

          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-8 text-slate-400 text-lg max-w-3xl leading-relaxed"
          >

            Personalized AI-powered interview preparation with adaptive viva,
            coding practice, HR mock rounds and intelligent runtime learning.

          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-5 mt-12"
          >

            {/* START */}

            <button
              onClick={() => navigate("/login")}
              className="px-9 py-4 bg-gradient-to-r from-violet-600 to-purple-500 hover:opacity-90 rounded-2xl text-lg font-medium transition shadow-[0_0_30px_rgba(139,92,246,0.35)]"
            >

              Start Interview

            </button>

            {/* DEMO */}

            <button
              onClick={() => {

                window.scrollTo({
                  top: 850,
                  behavior: "smooth",
                });

              }}
              className="px-9 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl text-lg transition backdrop-blur-xl"
            >

              Watch Demo

            </button>

          </motion.div>

        </section>

        {/* FEATURES */}

        <section className="px-6 md:px-10 pb-24">

          <div className="grid md:grid-cols-3 gap-6">

            {/* CARD 1 */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-violet-500/20 transition-all duration-300"
            >

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(139,92,246,0.4)]">

                🧠

              </div>

              <h2 className="text-2xl font-semibold mt-6">
                Persistent Memory
              </h2>

              <p className="text-slate-400 mt-4 leading-relaxed">

                MentorMind remembers your weak areas, interview history and learning patterns for smarter preparation.

              </p>

            </motion.div>

            {/* CARD 2 */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-violet-500/20 transition-all duration-300"
            >

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-700 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(59,130,246,0.35)]">

                🚀

              </div>

              <h2 className="text-2xl font-semibold mt-6">
                Adaptive Interviews
              </h2>

              <p className="text-slate-400 mt-4 leading-relaxed">

                Dynamic question difficulty based on your confidence, coding performance and communication skills.

              </p>

            </motion.div>

            {/* CARD 3 */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-violet-500/20 transition-all duration-300"
            >

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-700 flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(236,72,153,0.35)]">

                ⚡

              </div>

              <h2 className="text-2xl font-semibold mt-6">
                Runtime Intelligence
              </h2>

              <p className="text-slate-400 mt-4 leading-relaxed">

                Intelligent AI routing and optimized learning flow for premium interview preparation experience.

              </p>

            </motion.div>

          </div>

        </section>

      </div>

    </div>

  );
}

export default LandingPage;