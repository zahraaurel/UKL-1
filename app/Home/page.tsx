export default function Page() {
  return (
    <div className="text-white">

      {/* Hero / SMK Telkom */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 
                      flex flex-col md:flex-row items-center justify-between 
                      gap-8 md:gap-12">

        {/* Text */}
        <div className="flex-1 text-center md:text-left space-y-5">
          <p className="uppercase tracking-[0.25em] text-blue-200/70 text-xs">
            SMK TELKOM • DASHBOARD
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Welcome to  
            <span className="text-blue-500"> SMK Telkom Dashboard</span>
          </h1>

          <p className="text-black max-w-xl mx-auto md:mx-0">
            Explore school information, your reading progress, and your favorite writers.
          </p>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              alt="SMK Telkom"
              className="w-64 h-64 md:w-[380px] md:h-[380px]
                         object-cover rounded-full border-4 border-blue-300 
                         shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
            />
            <div className="absolute inset-0 -z-10 rounded-full bg-blue-400/20 blur-2xl" />
          </div>
        </div>
      </div>

      {/* About SMK Telkom */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="space-y-5 text-center">
          <p className="text-sm tracking-wide text-black">ABOUT SCHOOL</p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-500">
            SMK Telkom <span>Malang</span>
          </h2>
          <p className="max-w-3xl mx-auto text-black">
            SMK Telkom Malang adalah sekolah menengah kejuruan berbasis teknologi yang fokus pada keahlian IT.
            Lingkungannya modern dan mendukung perkembangan digital.
          </p>
        </div>
      </section>

      {/* Reading List */}
      <section className="border-y border-white/10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl  text-white md:text-4xl font-bold mb-8 text-center">
            <span>Reading List</span> 
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Dune",
              "Pride and Prejudice",
              "Atomic Habits",
              "1984",
              "Norwegian Wood",
              "The Alchemist",
            ].map((book) => (
              <div
                key={book}
                className="rounded-xl border border-white/10 bg-white/5 p-5 text-center"
              >
                <p className="text-lg font-semibold">{book}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writers */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Favorite Writers
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            "Haruki Murakami",
            "Jane Austen",
            "George Orwell",
            "Frank Herbert",
            "Paulo Coelho",
            "Fyodor Dostoevsky",
          ].map((writer) => (
            <div
              key={writer}
              className="rounded-xl border border-white/10 bg-white/5 p-5 text-center"
            >
              <p className="text-lg font-semibold text-blue-200">{writer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
