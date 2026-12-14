import { motion } from "framer-motion";
import { FiAward, FiCheckCircle } from "react-icons/fi";
import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import GlassCard from "../../components/GlassCard/GlassCard";
import Badge from "../../components/Badge/Badge";
import {
  certificates,
  externalLinkIcon as FiExternalLink,
} from "../../data/portfolioData";

/**
 * Certificates
 * ----------------------------------------------------------------------------
 * Verified internship and training credentials. Cards with a verified
 * external URL open the credential in a new tab; others render as clean
 * non-linked cards without fabricated verification URLs.
 */
function Certificates() {
  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-28"
      aria-label="Certificates"
    >
      <Container>
        <SectionTitle
          eyebrow="Certifications"
          title="Experience backed by verified credentials"
          highlight="verified credentials"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => {
            const cardBody = (
              <GlassCard className="flex h-full flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="glass-surface flex h-11 w-11 items-center justify-center rounded-xl text-primary">
                    <FiAward className="h-5 w-5" aria-hidden="true" />
                  </span>

                  {cert.credentialUrl ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                      Credential
                      <FiExternalLink
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <Badge variant="neutral" icon={FiCheckCircle}>
                      Verified
                    </Badge>
                  )}
                </div>

                <h3 className="mt-5 text-base font-semibold leading-snug text-text-primary sm:text-lg">
                  {cert.title}
                </h3>

                <p className="mt-auto pt-4 text-sm text-text-secondary">
                  {cert.issuer} &middot;{" "}
                  <span className="text-text-muted">{cert.date}</span>
                </p>
              </GlassCard>
            );

            return cert.credentialUrl ? (
              <motion.a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="block h-full rounded-card"
                aria-label={`View credential: ${cert.title} from ${cert.issuer}`}
              >
                {cardBody}
              </motion.a>
            ) : (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="h-full"
              >
                {cardBody}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Certificates;
