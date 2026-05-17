import LoginForm from "../components/auth/LoginForm";

function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020617] flex items-center justify-center px-6">

      {/* Deep Space Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070B34] via-[#050816] to-black" />

      {/* Purple Nebula */}
      <div className="absolute top-[-250px] left-[-250px] w-[700px] h-[700px] bg-purple-700 opacity-30 blur-[180px] rounded-full" />

      {/* Blue Nebula */}
      <div className="absolute bottom-[-250px] right-[-250px] w-[700px] h-[700px] bg-blue-600 opacity-20 blur-[180px] rounded-full" />

      {/* Pink Glow */}
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-pink-500 opacity-10 blur-[120px] rounded-full" />

      {/* BIG PLANET */}
      <div className="absolute bottom-[-180px] left-[-120px] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-violet-400 via-purple-700 to-black shadow-[0_0_80px_rgba(139,92,246,0.5)] opacity-80" />

      {/* SMALL MOON */}
      <div className="absolute top-24 right-24 w-40 h-40 rounded-full bg-gradient-to-br from-slate-300 via-violet-300 to-slate-900 shadow-[0_0_50px_rgba(255,255,255,0.2)] opacity-70" />

      {/* Stars Layer */}
      <div className="absolute inset-0">

        <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full animate-pulse"></div>

        <div className="absolute top-32 left-1/3 w-1 h-1 bg-violet-300 rounded-full animate-ping"></div>

        <div className="absolute top-60 right-40 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

        <div className="absolute bottom-40 left-32 w-1 h-1 bg-pink-300 rounded-full animate-ping"></div>

        <div className="absolute bottom-24 right-20 w-2 h-2 bg-white rounded-full animate-pulse"></div>

        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-blue-200 rounded-full animate-ping"></div>

        <div className="absolute top-1/4 left-2/3 w-2 h-2 bg-violet-200 rounded-full animate-pulse"></div>

        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-pink-200 rounded-full animate-ping"></div>

      </div>

      {/* Shooting Stars */}
      <div className="absolute top-40 left-1/3 w-40 h-[1px] bg-gradient-to-r from-white to-transparent rotate-[-25deg] opacity-50"></div>

      <div className="absolute bottom-52 right-1/4 w-52 h-[1px] bg-gradient-to-r from-violet-300 to-transparent rotate-[-30deg] opacity-40"></div>

      {/* Login Form */}
      <div className="relative z-10">
        <LoginForm />
      </div>

    </div>
  );
}

export default LoginPage;