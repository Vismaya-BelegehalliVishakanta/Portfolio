function Hero() {
  return (
    <section className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-cyan-400">Vismaya B V</span> 👋
      </h1>

      <h2 className="text-2xl text-gray-300 mb-6">
        Artificial Intelligence & Data Science Engineer
      </h2>

      <p className="max-w-2xl text-lg text-gray-400 mb-8">
        I love building AI applications, Machine Learning models,
        Data Science solutions, and modern web applications.
      </p>

      <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
        View Projects
      </button>
    </section>
  );
}

export default Hero;