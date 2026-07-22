function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold text-cyan-400">
          Vismaya B V
        </h1>

        {/* Navigation Links */}
        <ul className="flex gap-8">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#journey">Journey</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Resume Button */}
        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg font-medium transition-colors">
          Resume
        </button>
      </div>
    </nav>
  );
}

export default Navbar;