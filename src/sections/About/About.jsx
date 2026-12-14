import { motion } from "framer-motion";
import { FiBookOpen, FiCode, FiCpu, FiLayers } from "react-icons/fi";
import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GlassCard from "../../components/GlassCard/GlassCard";
import AnimatedCounter from "../../components/AnimatedCounter/AnimatedCounter";
import AuroraBackground from "../../components/AuroraBackground/AuroraBackground";
import { aboutCounters, owner } from "../../data/portfolioData";

const pillars = [
  {
    icon: FiLayers,
    title: "Full-Stack Engineering",
    description:
      "Designing responsive React interfaces backed by structured Node.js, Express, FastAPI, and SQL/NoSQL database architectures.",
  },
  {
    icon: FiCpu,
    title: "AI Application Development",
    description:
      "Building practical AI tools using machine learning classifiers, Retrieval-Augmented Generation (RAG), and local/cloud LLMs.",
  },
  {
    icon: FiCode,
    title: "Problem Solving & Continuous Learning",
    description:
      "Strengthening fundamentals in Java, Python, data structures, and software design through internships and real project builds.",
  },
];

/**
 * About
 * ----------------------------------------------------------------------------
 * Concise professional biography covering B.Tech IT education, full-stack
 * and AI interests, core engineering pillars, and verified portfolio metrics.
 */
function About() {
  const { education } = owner;

  return (
    <section id="about" className="relative py-20 sm:py-28" aria-label="About">
      <AuroraBackground variant="section" className="opacity-60" />

      <Container className="relative z-10">
        <SectionTitle
          eyebrow="About Me"
          title="Engineering that turns ideas into practical solutions"
          highlight="practical solutions"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Bio + pillars */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              I&rsquo;m {owner.name}, a{" "}
              <span className="font-medium text-text-primary">
                {education.degree}
              </span>{" "}
              undergraduate graduating in{" "}
              <span className="font-medium text-text-primary">
                {education.graduationYear}
              </span>{" "}
              at{" "}
              <span className="font-medium text-text-primary">
                {education.college}
              </span>
              . I focus on building full-stack web applications and AI-powered
              software solutions that address real-world workflows.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Through internships at the French Institute of Pondicherry (IFP),
              Thiranax, and Lumina Datamatics, I have worked across CMS
              engineering, full-stack MERN applications, and data processing
              workflows, alongside building AI tools like CodeSentinel AI,
              CiteWise AI, and GreenAir AI.
            </motion.p>

            <div className="mt-8 space-y-5">
              {pillars.map(({ icon: Icon, title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-4"
                >
                  <div className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column: Verified Metrics + Education Card */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {aboutCounters.map((counter, i) => (
                <motion.div
                  key={counter.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  <GlassCard className="flex h-full flex-col justify-center p-5 sm:p-6">
                    <span className="font-display text-3xl font-bold text-gradient-primary sm:text-4xl">
                      <AnimatedCounter
                        value={counter.value}
                        decimals={counter.decimals ?? 0}
                        suffix={counter.suffix}
                      />
                    </span>
                    <span className="mt-2 text-xs text-text-secondary sm:text-sm">
                      {counter.label}
                    </span>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <GlassCard interactive={false} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="glass-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary">
                    <FiBookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">
                      Education &middot; {education.period}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-text-primary sm:text-lg">
                      {education.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-text-secondary">
                      {education.college}
                    </p>
                    <p className="mt-2 font-mono text-xs text-text-muted">
                      CGPA: {education.cgpa}/10 &middot; Expected Graduation{" "}
                      {education.graduationYear}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
