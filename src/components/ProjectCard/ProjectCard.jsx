import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import GlassCard from "../GlassCard/GlassCard";
import Badge from "../Badge/Badge";
import { cn } from "../../utils/cn";

/**
 * ProjectCard
 * ----------------------------------------------------------------------------
 * Case-study project card displaying consistent visual preview, category,
 * description, problem statement, solution, verified technology stack, and
 * repository / live demo links.
 */
function ProjectCard({ project, featured = false }) {
  const {
    title,
    category,
    description,
    problem,
    solution,
    tech,
    githubUrl,
    liveUrl,
    image,
  } = project;

  const initials = title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <GlassCard
      as="article"
      gradientBorder={featured}
      className={cn(
        "flex h-full flex-col overflow-hidden p-0",
        featured && "lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr]"
      )}
    >
      {/* Preview Frame */}
      <div
        className={cn(
          "relative w-full overflow-hidden border-b border-border-glass bg-bg-elevated",
          featured
            ? "aspect-[16/10] lg:h-full lg:min-h-[300px] lg:border-b-0 lg:border-r"
            : "aspect-[16/9]"
        )}
      >
        {image ? (
          <img
            src={image}
            alt={`${title} application preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 via-bg-elevated to-secondary/15">
            <div className="absolute inset-0 grid-pattern opacity-60" />
            <span
              className="relative font-display text-5xl font-bold text-gradient-primary sm:text-6xl"
              aria-hidden="true"
            >
              {initials}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg/90 via-bg/40 to-transparent"
        />

        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{category}</Badge>
          {liveUrl && <Badge variant="success">Live Demo</Badge>}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="text-xl font-semibold text-text-primary sm:text-2xl">
          {title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {description}
        </p>

        {(problem || solution) && (
          <div className="mt-4 space-y-2.5 rounded-xl border border-border-glass bg-white/[0.02] p-3.5 text-xs leading-relaxed sm:text-[13px]">
            {problem && (
              <p className="text-text-secondary">
                <span className="font-semibold text-text-primary">Problem: </span>
                {problem}
              </p>
            )}
            {solution && (
              <p className="text-text-secondary">
                <span className="font-semibold text-primary">Solution: </span>
                {solution}
              </p>
            )}
          </div>
        )}

        <div
          className="mt-5 flex flex-wrap gap-1.5"
          role="list"
          aria-label={`Technologies used in ${title}`}
        >
          {tech.map((t) => (
            <Badge key={t} variant="neutral" role="listitem">
              {t}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              className="inline-flex items-center gap-2 rounded-lg border border-border-glass bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-border-glass-hover hover:text-primary sm:text-sm"
            >
              <FiGithub className="h-4 w-4" aria-hidden="true" />
              GitHub Repo
            </a>
          )}

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live demo`}
              className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20 sm:text-sm"
            >
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

export default ProjectCard;
