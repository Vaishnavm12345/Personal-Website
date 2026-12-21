const skills = [
  "Python",
  "FastAPI",
  "React",
  "SQLite",
  "Git",
  "Wireshark",
  "Cisco networking (CCNA)",
  "Darktrace NDR",
  "Google SecOps (SIEM)",
  "Agentic AI coding (Claude)",
];

const experience = [
  {
    role: "Engineer Trainee",
    company: "Integra Security Services, Doha",
    dates: "Apr 2026 – Present",
    text: "Built an IT/OT network asset discovery tool and monitor network alerts on Darktrace NDR.",
  },
  {
    role: "Cybersecurity Intern",
    company: "Mannai IT Solutions, Doha",
    dates: "May – Jun 2025",
    text: "Investigated security alerts in Google SecOps and LogRhythm SIEM.",
  },
];

const projects = [
  {
    name: "IT/OT Network Asset Discovery Tool",
    tech: "Python · FastAPI · React · SQLite · Scapy",
    text: "Finds the devices on a network and identifies their vendor, type and model with a confidence score. Built in 17 tested phases with Claude.",
  },
  {
    name: "LEGALS – AI Legal-Aid Chatbot",
    tech: "React · Neo4j",
    text: "Answers legal questions using a small language model and a knowledge graph. Selected as a top project of the B.Tech batch.",
  },
  {
    name: "Intrusion Detection and Prevention System",
    tech: "Snort",
    text: "Rules that spot network intrusion attempts and alert the server.",
  },
];

export default function Home() {
  return (
 <>   
 <section className="flex flex-col">
  <p className="font-bold text-lg">Summary</p>
  <p className="mt-2 pl-1">I am a tech enthusiast with a Computer Science & Engineering Degree</p>
 </section>
 <section>
  <p className="font-bold text-lg mt-5">About Me</p>
  <p className="mt-2 pl-1">I Graduated from Amrita University in 2026 with hands-on experience from two internships with Doha-based companies. I am a Software developer who works with agentic AI (Claude) as a coding partner, taking projects from architecture and phased build plans to tested, working code. Born and raised in Doha. </p>
 </section>
 <section>
  <h2 className="text-lg font-bold mt-5">Skills</h2>
    <ul className=" mt-3 flex flex-wrap gap-2 pl-1">
          {skills.map((skill) => (
            <li key={skill} className="rounded-full border px-3 py-1 text-sm">
              {skill}
            </li>
          ))}
    </ul>
 </section>

 {/* Experience */}
 <section>
  <h2 className="text-lg font-bold mt-5">Experience</h2>
    <div className="mt-3 space-y-6 pl-1">
          {experience.map((job) => (
              <div key={job.company}>
                <h3 className="font-semibold">
                  {job.role} – {job.company}
                </h3>
                <span className="text-sm text-gray-500">{job.dates}</span>
                <p className="mt-1">{job.text}</p>
              </div>
          ))}
    </div>
 </section>

 {/* Projects */}
 <section>
  <h2 className="text-lg font-bold mt-3">Projects</h2>
    <div className="mt-4 grid gap-4 sm:grid-cols-2 pl-1">
          {projects.map((project) => (
            <div key={project.name} className="rounded-3xl border p-5">
              <h3 className="font-semibold">{project.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{project.tech}</p>
              <p className="mt-2 text-sm">{project.text}</p>
            </div>
          ))}
    </div>
 </section>

 {/* Certifications */}
 <section>
  <h2 className="text-lg font-bold mt-3">Certifications</h2>
    <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>CCNA – Cisco Certified Network Associate</li>
          <li>Fortinet NSE 3 – Network Security Associate</li>
        </ul>
      </section>

 {/* Contact */}
 <section>
  <h2 className="text-lg font-bold mt-3">Contact</h2>
    <p className="mt-3 pl-1">Email:{" "}
      <a href="mailto:vaishnav.murugavel@gmail.com" className="underline">vaishnav.murugavel@gmail.com
      </a>
    </p>
 </section>
 </>
  );
}