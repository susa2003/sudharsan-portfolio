import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { SiReact, SiNodedotjs, SiPython, SiFastapi } from "react-icons/si";
import Container from "../../components/Container/Container";
import Button from "../../components/Button/Button";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import SocialIcons from "../../components/SocialIcons/SocialIcons";
import Badge from "../../components/Badge/Badge";
import AnimatedCounter from "../../components/AnimatedCounter/AnimatedCounter";
import AuroraBackground from "../../components/AuroraBackground/AuroraBackground";
import { owner, heroStats } from "../../data/portfolioData";

const floatingBadges = [
  { icon: SiReact, label: "React", color: "#61DAFB", position: "top-5 -left-4 lg:-left-10" },
  { icon: SiNodedotjs, label: "Node.js", color: "#5FA04E", position: "top-1/3 -right-4 lg:-right-10" },
  { icon: SiPython, label: "Python", color: "#3776AB", position: "bottom-16 -left-4 lg:-left-12" },
  { icon: SiFastapi, label: "FastAPI", color: "#10E88F", position: "bottom-4 -right-4 lg:-right-10" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * Hero
 * ----------------------------------------------------------------------------
 * Above-the-fold introduction featuring Sudharsan K.'s headline, bio summary,
 * primary CTAs (View Projects & Download Resume), verified social links,
 * accurate metrics, and studio portrait.
 */
function Hero() {
  const [isImageHovered, setIsImageHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
      aria-label="Introduction"
    >
      <AuroraBackground variant="hero" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* ---------------------------------------------------------- LEFT: COPY */}
          <div className="min-w-0">
            {owner.statusLabel && (
              <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
                <Badge variant="success" pulse wrap className="mb-6 max-w-full text-left text-[11px] sm:text-xs">
                  {owner.statusLabel}
                </Badge>
              </motion.div>
            )}

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary sm:text-sm"
            >
              Hi, I&rsquo;m
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
            >
              {owner.name}
            </motion.h1>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-4 text-lg font-medium sm:text-2xl"
            >
              <span className="text-gradient-primary">{owner.headline}</span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {owner.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <MagneticButton strength={0.22}>
                <Button
                  href="#projects"
                  variant="primary"
                  size="lg"
                  icon={FiArrowRight}
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  View Projects
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.22}>
                <Button
                  href={owner.resumeUrl}
                  download="Sudharsan_K_Resume.pdf"
                  variant="secondary"
                  size="lg"
                  icon={FiDownload}
                  className="w-full sm:w-auto"
                >
                  Download Resume
                </Button>
              </MagneticButton>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={6}
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <SocialIcons />
              <span className="hidden h-7 w-px bg-border-glass sm:inline-block" aria-hidden="true" />
              <p className="text-sm text-text-muted">{owner.location}</p>
            </motion.div>

            {/* Verified Stats */}
            <motion.dl
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={7}
              className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border-glass pt-7 sm:gap-6"
            >
              {heroStats.map((stat) => (
                <div key={stat.id}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-bold text-text-primary sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dd className="mt-1 text-[11px] uppercase tracking-wide text-text-muted sm:text-xs">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ---------------------------------------------------------- RIGHT: PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative mx-auto w-full max-w-[20rem] sm:max-w-[23rem] lg:max-w-none"
          >
            <div
              className="relative mx-auto aspect-square w-full"
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseLeave={() => setIsImageHovered(false)}
            >
              {/* Ambient glow behind portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 animate-pulse-slow rounded-[2rem] bg-gradient-to-br from-primary/35 via-secondary/25 to-primary/15 blur-3xl"
              />

              {/* Portrait frame */}
              <div className="gradient-border relative h-full w-full overflow-hidden rounded-[2rem] p-1.5">
                <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-bg-elevated">
                  <picture>
                    <source srcSet={owner.profileWebp} type="image/webp" />
                    <img
                      src={owner.profileImage}
                      alt="Sudharsan K. — Full Stack and AI Application Developer"
                      width={800}
                      height={800}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                  <div className="pointer-events-none absolute inset-0 grid-pattern opacity-35" />
                </div>
              </div>

              {/* Hover-revealed floating tech badges (desktop/tablet) */}
              {floatingBadges.map(({ icon: Icon, label, color, position }, i) => (
                <motion.div
                  key={label}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={
                    isImageHovered
                      ? { opacity: 1, scale: 1, y: [0, -8, 0] }
                      : { opacity: 0, scale: 0.7, y: 0 }
                  }
                  transition={
                    isImageHovered
                      ? {
                          opacity: { duration: 0.25, delay: i * 0.06 },
                          scale: { duration: 0.25, delay: i * 0.06 },
                          y: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                        }
                      : { duration: 0.2 }
                  }
                  className={`glass-surface pointer-events-none absolute ${position} z-20 hidden items-center gap-2 rounded-xl px-3 py-2 shadow-glass sm:flex`}
                >
                  <Icon className="h-4 w-4" style={{ color }} />
                  <span className="text-xs font-medium text-text-primary">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-hidden="true"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-text-muted">Scroll</span>
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border-glass p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
