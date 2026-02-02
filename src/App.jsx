import { useMemo, useState } from "react";

const projectsData = [
  {
    title: "GrowthSpace — Growth Marketing Agency",
    type: "UI/UX • Web",
    tags: ["Brand UI", "Landing Page", "Design System"],
    desc: "Clean modern interface with bold identity and strong hierarchy.",
    links: {
      figma:
        "https://www.figma.com/proto/9slyPg06wmQdUOYY6ttx15/GrowthSpace?node-id=0-1&t=NvbQuvBnKHJvCzi1-1",
      drive:
        "https://drive.google.com/file/d/1y1_Bv746DurXQJRIcHJdYXEEiBx3RCS1/view",
    },
    images: [
      "/projects/growthspace/1.png",
      "/projects/growthspace/2.png",
      "/projects/growthspace/3.png",
    ],
  },
  {
    title: "Grabber Grocery App",
    type: "UI/UX • Mobile",
    tags: ["User Flows", "Prototype", "Responsive"],
    desc: "Onboarding → listing → cart → checkout with prototypes.",
    links: {
      figma:
        "https://www.figma.com/proto/YJNt9CzNJ1E8UNK6xi7E8k/Grabber-Grocrey-App?node-id=1-1985&t=jLe1YTTkedmrt7xB-1",
      drive:
        "https://drive.google.com/file/d/1dIAWFk1ADJH8ORdF67lC0WBMRuCj_J4i/view",
    },
    images: ["/projects/grabber/1.png", "/projects/grabber/2.png"],
  },
  {
    title: "EV-B Electric Scooter Landing Page",
    type: "UI/UX • Web",
    tags: ["Conversion", "CTA", "Layout"],
    desc: "Product landing page focused on clarity, metrics readability, and a strong pre-order CTA.",
    links: {
      figma:
        "https://www.figma.com/proto/AxuSEfGIGftAoRQj2PEB2l/E-bike-Web-UI-Design?node-id=1-2&t=Vs5HT9rIo8immfJy-1",
      drive:
        "https://drive.google.com/file/d/12zBjEfLIlifl8YeCDwYdS2f8pRcnV5HW/view",
    },
    images: ["/projects/evb/1.png"],
  },
];

const skills = [
  { label: "UI Design", level: "Advanced" },
  { label: "Wireframing (Lo/Hi)", level: "Advanced" },
  { label: "Prototyping (Figma)", level: "Advanced" },
  { label: "Design Systems", level: "Intermediate" },
  { label: "Responsive Web UI", level: "Advanced" },
  { label: "React + Tailwind", level: "Advanced" },
  { label: "Motion Basics", level: "Intermediate" },
];

const tools = [
  "Figma",
  "Adobe Illustrator",
  "Photoshop",
  "Canva",
  "Premiere Pro",
  "After Effects",
  "Git",
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div className="mb-8">
      <p className="text-xs tracking-[0.25em] uppercase text-orange-300/70">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
        {title}
      </h2>
      {sub ? <p className="mt-2 text-white/60 max-w-2xl">{sub}</p> : null}
    </div>
  );
}

function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute top-52 left-10 h-72 w-72 rounded-full bg-red-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />
    </div>
  );
}

function Modal({ open, onClose, project }) {
  const [idx, setIdx] = useState(0);

  if (!open || !project) return null;

  const images = project.images || [];
  const hasImages = images.length > 0;

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="absolute left-1/2 top-1/2 w-[92%] max-w-3xl -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-orange-300/70">
                {project.type}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-white/60">{project.desc}</p>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Close
            </button>
          </div>

          {/* GALLERY */}
          <div className="mt-6">
            <p className="text-sm font-medium text-white/80">Design Gallery</p>

            {!hasImages ? (
              <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/60 text-sm">
                No images added yet. Put files in{" "}
                <span className="text-white/80">public/projects/...</span>
                and add paths in{" "}
                <span className="text-white/80">project.images</span>.
              </div>
            ) : (
              <div className="mt-3">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <img
                    src={images[idx]}
                    alt={`${project.title} screen ${idx + 1}`}
                    className="w-full max-h-105 object-contain"
                    loading="lazy"
                  />

                  {/* controls */}
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 px-3 py-2 text-white/80 hover:bg-black/60"
                  >
                    ‹
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 px-3 py-2 text-white/80 hover:bg-black/60"
                  >
                    ›
                  </button>
                </div>

                {/* thumbnails */}
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setIdx(i)}
                      className={[
                        "shrink-0 rounded-xl border p-1",
                        i === idx
                          ? "border-orange-500/60 bg-orange-500/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10",
                      ].join(" ")}
                    >
                      <img
                        src={src}
                        alt={`thumb ${i + 1}`}
                        className="h-16 w-24 object-cover rounded-lg"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-xs text-white/45">
                  {idx + 1} / {images.length}
                </p>
              </div>
            )}
          </div>

          {/* LINKS */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.links.figma}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-linear-to-r from-orange-500 to-red-600 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              View Figma
            </a>
            <a
              href={project.links.drive}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              View Drive
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const filters = ["All", "UI/UX", "Frontend"];

  const filtered = useMemo(() => {
    if (active === "All") return projectsData;
    if (active === "UI/UX") return projectsData; // all are UI/UX now; keep for future
    if (active === "Frontend") return []; // add frontend dev projects later
    return projectsData;
  }, [active]);

  const openProject = (p) => {
    setSelected(p);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="relative">
        <Glow />

        {/* NAV */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/60 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-linear-to-br from-orange-500 to-red-600" />
              <div>
                <p className="text-sm font-semibold leading-none">
                  Anuj Hansda
                </p>
                <p className="text-xs text-white/60 leading-none mt-1">
                  UI/UX + Frontend Engineer
                </p>
              </div>
            </div>

            <nav className="hidden sm:flex items-center gap-6 text-sm text-white/70">
              <a className="hover:text-white" href="#projects">
                Projects
              </a>
              <a className="hover:text-white" href="#skills">
                Skills
              </a>
              <a className="hover:text-white" href="#about">
                About
              </a>
              <a className="hover:text-white" href="#contact">
                Contact
              </a>
            </nav>

            <a
              href="#contact"
              className="rounded-xl bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 border border-white/10"
            >
              Let’s talk
            </a>
          </div>
        </header>

        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                Available for UI/UX & Frontend roles
              </p>

              <h1 className="mt-5 text-4xl sm:text-5xl font-semibold leading-tight">
                Designing beautiful experiences, <br />
                <span className="bg-linear-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
                  building them in React.
                </span>
              </h1>

              <p className="mt-4 text-white/65 max-w-xl">
                I’m a UI/UX designer and frontend engineer who loves clean
                layouts, strong visual hierarchy, and smooth interactions. I
                design in Figma and ship responsive interfaces with React +
                Tailwind.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="rounded-xl bg-linear-to-r from-orange-500 to-red-600 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white/80 hover:bg-white/10"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                <Badge>UI Design</Badge>
                <Badge>Prototyping</Badge>
                <Badge>Design Systems</Badge>
                <Badge>React</Badge>
                <Badge>Tailwind</Badge>
              </div>
            </div>

            {/* HERO CARD */}
            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
                <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                  Highlight
                </p>
                <h3 className="mt-2 text-xl font-semibold">Project-Driven</h3>
                <p className="mt-2 text-white/60">
                  Each project includes purpose, UX intent, and key
                  screens/flows.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
                    <p className="text-sm font-medium">UX First</p>
                    <p className="mt-1 text-sm text-white/60">
                      Clear flows, accessibility, hierarchy.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
                    <p className="text-sm font-medium">Build Ready</p>
                    <p className="mt-1 text-sm text-white/60">
                      Components, responsive grids, clean code.
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-linear-to-br from-orange-500/10 to-red-600/10 p-4">
                  <p className="text-sm font-medium">Case-Study</p>
                  <p className="mt-1 text-sm text-white/60">
                    Problem → Research → Wireframes → UI → Prototype → Outcome.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle
            eyebrow="Selected work"
            title="Projects that show design + execution"
            sub="Click a project to view highlights."
            // Later we can add full case-study pages and screenshots.
          />

          <div className="mb-6 flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={[
                  "rounded-full px-4 py-2 text-sm border",
                  active === f
                    ? "border-orange-500/40 bg-orange-500/10 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
                ].join(" ")}
              >
                {f}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/70">
              No frontend-only projects added yet. Add your React projects here
              and this filter will start showing them.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filtered.map((p) => (
                <button
                  key={p.title}
                  onClick={() => openProject(p)}
                  className="group text-left rounded-3xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-orange-300/70">
                        {p.type}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold group-hover:text-white">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/60">{p.desc}</p>
                    </div>
                    <div className="h-10 w-10 rounded-2xl border border-white/10 bg-linear-to-br from-orange-500/20 to-red-600/20" />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>

                  <div className="mt-5 text-sm text-white/70">
                    <span className="text-orange-300/80">Open</span> →
                    Highlights & links
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle
            eyebrow="Capabilities"
            title="Skills & tools"
            sub="A mix of design fundamentals and frontend execution."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-medium text-white/80">Core skills</p>
              <div className="mt-4 space-y-3">
                {skills.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/50 px-4 py-3"
                  >
                    <span className="text-sm text-white/75">{s.label}</span>
                    <span className="text-xs text-white/55">{s.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-medium text-white/80">Tools</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-linear-to-br from-orange-500/10 to-red-600/10 p-5">
                <p className="text-sm font-medium">Frontend Engineer angle</p>
                <p className="mt-2 text-sm text-white/60">
                  I don’t just design screens — I can implement responsive,
                  reusable UI components and ship production-ready interfaces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle
            eyebrow="Story"
            title="About me"
            // sub="Short and recruiter-friendly. We can expand this into a longer narrative later."
          />

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <p className="text-white/65 leading-relaxed">
              I’m Anuj, a UI/UX designer and frontend engineer. I love clean
              visual systems, meaningful interactions, and layouts that guide
              users naturally. My workflow usually starts with understanding the
              goal, sketching or wireframing, building a consistent UI, and
              finally implementing it with React and Tailwind for a responsive
              finish.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Badge>Visual hierarchy</Badge>
              <Badge>Typography</Badge>
              <Badge>Accessibility basics</Badge>
              <Badge>Component UI</Badge>
              <Badge>Responsive layouts</Badge>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-14 pb-20">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s build something clean & impactful"
            // sub="Add your real links here (email, LinkedIn, Figma)."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-sm font-medium text-white/80">Reach me</p>
              <div className="mt-4 space-y-3 text-white/65">
                <p>
                  <span className="text-white/80">Email:</span>{" "}
                  anujhansda14@gmail.com
                </p>
                <p>
                  <span className="text-white/80">Phone:</span> +91 6201103153
                </p>
                <p>
                  <span className="text-white/80">LinkedIn:</span>{" "}
                  linkedin.com/in/anujhansda
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="rounded-xl bg-linear-to-r from-orange-500 to-red-600 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                  href="https://drive.google.com/file/d/1pFSv99dCL-U29MPkAG7xKiCuQJHysFFS/view?usp=drivesdk"
                >
                  Download Resume
                </a>
                <a
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
                  href="#"
                >
                  View Figma
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <p className="text-sm font-medium text-white/80">
                Send a message
              </p>

              <div className="mt-4 space-y-3">
                <input
                  className="w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-orange-500/40"
                  placeholder="Your name"
                />
                <input
                  className="w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-orange-500/40"
                  placeholder="Your email"
                />
                <textarea
                  rows="4"
                  className="w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-orange-500/40"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button className="mt-4 w-full rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/80 hover:bg-white/15 border border-white/10">
                Send
              </button>

              {/* <p className="mt-3 text-xs text-white/45">
                (This is UI only for now — we can connect EmailJS / Formspree
                later.)
              </p> */}
            </form>
          </div>

          <footer className="mt-10 text-center text-xs text-white/40">
            © {new Date().getFullYear()} Anuj Hansda — UI/UX + Frontend Engineer
          </footer>
        </section>

        <Modal open={open} onClose={() => setOpen(false)} project={selected} />
      </div>
    </div>
  );
}
