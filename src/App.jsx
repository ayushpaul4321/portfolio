export default function Portfolio() {
  const projects = [
    {
      title: "Sentinel Flow",
      desc: "Temporal Explainable Adaptive Firewall for real-time threat detection.",
    },
    {
      title: "Ashwini API",
      desc: "Secure healthcare interoperability platform with OAuth2 & RBAC.",
    },
    {
      title: "BioSync Fusion",
      desc: "Real-time physiological signal fusion and adaptive control system.",
    },
  ];

  const skills = [
    "React",
    "Python",
    "FastAPI",
    "Node.js",
    "Docker",
    "AI/ML",
    "Cybersecurity",
    "PostgreSQL",
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 backdrop-blur-md sticky top-0 z-50 bg-[#050816]/70 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wide">Paul Ayush</h1>
        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col justify-center items-center text-center h-screen px-6">
        <div className="animate-pulse w-28 h-28 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 blur-xl opacity-50 absolute"></div>

        <h1 className="text-5xl md:text-7xl font-extrabold z-10">
          PAUL AYUSH BARUN
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl z-10">
          Systems-focused Software Engineer building secure, intelligent & scalable platforms.
        </p>

        <div className="mt-8 flex gap-4 z-10 flex-wrap justify-center">
          <a
            href="https://github.com"
            target="_blank"
            className="px-6 py-3 rounded-xl bg-cyan-500 hover:scale-105 transition duration-300 font-semibold"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-cyan-400 hover:bg-cyan-500/10 transition duration-300"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-cyan-400 transition duration-300">
          <p className="text-gray-300 leading-8 text-lg">
            Integrated MTech student at VIT with experience in AI, cybersecurity,
            healthcare interoperability and scalable backend systems. Winner of
            Smart India Hackathon 2025 with strong focus on secure and explainable architectures.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="px-8 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-400 hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
              <p className="text-gray-400">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="px-8 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-10">Achievements</h2>

        <div className="space-y-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            🏆 Smart India Hackathon 2025 – National Winner
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            🎤 INSAYF Symposium – Speaker & Poster Presenter
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            🥇 National Mathematics Olympiad – Gold Medalist
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-20 text-center">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <p className="text-gray-300 text-lg mb-6">
          paulayush.barun2022@vitstudent.ac.in
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="https://github.com"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-cyan-500/20 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-cyan-500/20 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-gray-500 border-t border-white/10">
        © 2026 Paul Ayush Barun
      </footer>
    </div>
  );
}
