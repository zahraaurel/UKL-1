export default function DashboardPage() {
  return (
    <div className="text-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">

        <div className="flex-1 text-center md:text-left space-y-5 relative z-1">
          <p className="uppercase tracking-[0.2em] text-white/70 text-xs">
            Dashboard • SMK Telkom • Reading • Writers
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Welcome to <span className="text-yellow-400">Your Dashboard</span> <br className="hidden md:block" />
            <span className="text-yellow-300/90">SMK Telkom • Reading • Writers</span>
          </h1>
          <p className="text-white/80 max-w-xl mx-auto md:mx-0">
            Explore information about SMK Telkom, your personal reading list, and your favorite writers.
          </p>
        </div>

        <div className="flex-1 flex justify-center md:justify-end relative z-1">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              alt="SMK Telkom"
              className="w-64 h-64 md:w-[380px] md:h-[380px] object-cover rounded-full border-4 border-yellow-400 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
            />
            <div className="absolute inset-0 -z-10 rounded-full bg-yellow-400/10 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Section lainnya tetap sama */}
    </div>
  );
}
