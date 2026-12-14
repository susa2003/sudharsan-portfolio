import { motion } from "framer-motion";
import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GlassCard from "../../components/GlassCard/GlassCard";
import { skillCategories } from "../../data/portfolioData";
import { cn } from "../../utils/cn";

/**
 * Skills
 * ----------------------------------------------------------------------------
 * Categorized technical stack across Frontend, Backend, Database, AI / ML,
 * and Tools & Platforms. Intentionally omits arbitrary percentage bars.
 */
function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28" aria-label="Skills">
      <Container>
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technologies I build and ship with"
          highlight="build and ship"
          description="Grouped by layer across full-stack web engineering, databases, AI/ML workflows, and developer tooling."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, catIndex) => {
            const isTopRow = catIndex < 2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: catIndex * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  isTopRow ? "lg:col-span-3" : "lg:col-span-2",
                  catIndex === 4 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <GlassCard interactive={false} className="h-full p-5 sm:p-7">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {category.title}
                    </h3>
                    <span className="font-mono text-xs text-text-muted">
                      {String(catIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {category.description}
                  </p>

                  <div
                    className={cn(
                      "mt-6 grid grid-cols-2 gap-3",
                      isTopRow ? "sm:grid-cols-3" : "sm:grid-cols-2"
                    )}
                  >
                    {category.skills.map(({ name, icon: Icon, color }) => (
                      <motion.div
                        key={name}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-border-glass bg-white/[0.02] px-3 py-4 text-center transition-colors duration-300 hover:border-border-glass-hover hover:bg-white/[0.05]"
                      >
                        <Icon
                          className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                          style={{ color }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium leading-snug text-text-secondary transition-colors group-hover:text-text-primary">
                          {name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
