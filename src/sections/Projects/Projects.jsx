import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/portfolioData";
import { cn } from "../../utils/cn";

const categories = ["All", "Full Stack", "AI & ML"];

/**
 * Projects
 * ----------------------------------------------------------------------------
 * Filterable showcase of verified full-stack and AI/ML projects inspected
 * directly from github.com/susa2003.
 */
function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    const base =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    const featured = base.filter((p) => p.featured);
    const rest = base.filter((p) => !p.featured);
    return [...featured, ...rest];
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28"
      aria-label="Projects"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Selected Work"
            title="Building practical solutions with modern technology"
            highlight="practical solutions"
            description="Selected full-stack and AI/ML projects built across web platforms, static code analysis, RAG workflows, and environmental analytics."
          />

          {/* Category filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm",
                    isSelected
                      ? "border-primary/50 bg-primary/15 text-primary shadow-glow-primary"
                      : "border-border-glass bg-white/[0.02] text-text-secondary hover:border-border-glass-hover hover:text-text-primary"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: (i % 4) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                project.featured &&
                  activeCategory === "All" &&
                  "lg:col-span-2"
              )}
            >
              <ProjectCard
                project={project}
                featured={Boolean(project.featured && activeCategory === "All")}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;
