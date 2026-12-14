import { motion } from "framer-motion";
import { FiBriefcase, FiCheck, FiExternalLink } from "react-icons/fi";
import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GlassCard from "../../components/GlassCard/GlassCard";
import Badge from "../../components/Badge/Badge";
import { useGsapAnimation } from "../../hooks/useGsapAnimation";
import { experience } from "../../data/portfolioData";

/**
 * Experience
 * ----------------------------------------------------------------------------
 * Chronological timeline of verified internships across Thiranax, Lumina
 * Datamatics, and French Institute of Pondicherry (IFP).
 */
function Experience() {
  const timelineRef = useGsapAnimation(({ container, gsap }) => {
    const spine = container.querySelector(".timeline-spine");
    if (!spine) return;
    gsap.fromTo(
      spine,
      { scaleY: 0, transformOrigin: "top center" },
      { scaleY: 1, duration: 1.0, ease: "power3.out" }
    );
  }, []);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28"
      aria-label="Experience"
    >
      <Container>
        <SectionTitle
          eyebrow="Internship Experience"
          title="Where learning turned into real-world experience"
          highlight="real-world experience"
        />

        <ol ref={timelineRef} className="relative mt-14 space-y-8 sm:pl-4">
          {/* Timeline spine */}
          <div
            aria-hidden="true"
            className="timeline-spine absolute left-[1.15rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-border-glass to-transparent sm:block"
          />

          {experience.map((job, i) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative sm:pl-14"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="glass-surface absolute left-0 top-1 hidden h-9 w-9 items-center justify-center rounded-full text-primary sm:flex"
              >
                <FiBriefcase className="h-4 w-4" />
              </span>

              <GlassCard className="p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary sm:text-xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{job.type}</Badge>
                    <Badge variant="neutral">{job.period}</Badge>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {job.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-text-secondary"
                    >
                      <FiCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-glass pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {job.stack.map((item) => (
                      <Badge key={item} variant="neutral">
                        {item}
                      </Badge>
                    ))}
                  </div>

                  {job.credentialUrl && (
                    <a
                      href={job.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-text-primary sm:text-sm"
                    >
                      View Certificate
                      <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export default Experience;
