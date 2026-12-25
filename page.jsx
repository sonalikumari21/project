

export default function Home() {
  const skills = [
    "HTML", "CSS", "JavaScript",
    "React.js", "Next.js", "Tailwind CSS",
    "C#", ".NET"
  ];

  const projects = [
    {
      title: "Tourism Website",
      description:
        "A responsive tourism website where users can explore beautiful destinations and travel information.",
      tech: "Next.js • Tailwind CSS • JavaScript",
      number: "01",
    },
    {
      title: "Ticket Booking Website",
      description:
        "A modern ticket booking interface with destination search and responsive design.",
      tech: "React.js • Tailwind CSS",
      number: "02",
    },
    {
      title: "District Directory",
      description:
        "A district-wise directory project for displaying organized information.",
      tech: "C# • .NET • API",
      number: "03",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080808] text-white">
     

      {/* HERO SECTION */}
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-12 px-6 pt-32 md:flex-row md:justify-between md:pt-20">

        <div className="max-w-xl">
          <p className="mb-4 text-sm font-medium tracking-[4px] text-purple-400">
            HELLO, I AM
          </p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            Sonali <span className="text-purple-500">Kumari</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-300">
            Frontend Web Developer
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-gray-400">
            I am a passionate web developer with a background in
            Computer Applications. I enjoy creating modern,
            responsive and user-friendly websites using
            modern web technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-purple-600 px-7 py-3 font-semibold transition hover:bg-purple-700"
            >
              Get In Touch →
            </a>

            <a
              href="/resume.pdf"
              download
              className="rounded-lg border border-gray-600 px-7 py-3 transition hover:border-purple-500 hover:bg-white/5"
            >
              Download Resume ↓
            </a>
          </div>
        </div>

        {/* PROFILE PHOTO PLACEHOLDER */}
        <div className="flex h-64 w-64 shrink-0 items-center justify-center rounded-full border-4 border-purple-500/50 bg-gradient-to-br from-purple-900 to-gray-900 shadow-[0_0_60px_rgba(147,51,234,0.25)] md:h-80 md:w-80">
          <span className="text-7xl font-bold text-white">
           
          </span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-28 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm tracking-[4px] text-purple-400">INTRODUCTION</p>
          <h2 className="mt-3 text-4xl font-bold">
            About <span className="text-purple-500">Me</span>
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-9 text-gray-400">
            My name is Sonali Kumari. I have a background in
            Computer Applications and an interest in web development.
            I enjoy learning new technologies, solving problems
            and building creative web applications.
            My goal is to grow as a web developer and create
            useful digital experiences.
          </p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="scroll-mt-28 bg-[#101010] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm tracking-[4px] text-purple-400">WHAT I KNOW</p>
          <h2 className="mt-3 text-4xl font-bold">
            My <span className="text-purple-500">Skills</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-xl border border-white/10 bg-[#181818] p-6 text-center font-semibold text-gray-300 transition hover:-translate-y-2 hover:border-purple-500 hover:text-purple-400"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="scroll-mt-28 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm tracking-[4px] text-purple-400">MY WORK</p>
          <h2 className="mt-3 text-4xl font-bold">
            My <span className="text-purple-500">Projects</span>
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.number}
                className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition hover:-translate-y-2 hover:border-purple-500"
              >
                <p className="text-4xl font-bold text-purple-500/50">
                  {project.number}
                </p>

                <h3 className="mt-6 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-28 leading-7 text-gray-400">
                  {project.description}
                </p>

                <p className="mt-5 text-sm text-purple-400">
                  {project.tech}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="scroll-mt-28 bg-[#101010] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm tracking-[4px] text-purple-400">MY JOURNEY</p>
          <h2 className="mt-3 text-4xl font-bold">
            My <span className="text-purple-500">Education</span>
          </h2>

          <div className="mt-10 max-w-xl rounded-2xl border border-white/10 bg-[#181818] p-8">
            <span className="text-sm text-purple-400">
              Computer Applications
            </span>
            <h3 className="mt-3 text-2xl font-bold">Bachelor of Computer Applications</h3>
            <p className="mt-3 text-gray-400">
              BCA
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-28 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm tracking-[4px] text-purple-400">LET'S CONNECT</p>

          <h2 className="mt-4 text-4xl font-bold">
            Contact <span className="text-purple-500">Me</span>
          </h2>

          <p className="mt-5 text-gray-400">
            Have a project or an opportunity? I would love to hear from you.
          </p>

          <a
            href="mailto:yourmail@gmail.com"
            className="mt-8 inline-block rounded-lg bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-700"
          >
            Send Me an Email →
          </a>

          <div className="mt-8 flex justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-purple-400">Instagram</a>
            <a href="#" className="hover:text-purple-400">Facebook</a>
            <a href="#" className="hover:text-purple-400">LinkedIn</a>
            <a href="#" className="hover:text-purple-400">GitHub</a>
          </div>
        </div>
      </section>

     
    </main>
  );
}