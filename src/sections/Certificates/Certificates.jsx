import { motion } from "framer-motion";
import { FiAward, FiCheckCircle, FiShield } from "react-icons/fi";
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
 * Verified internship and training credentials. Each card renders action
 * buttons for viewing the certificate (and Credly badge verification where
 * available) in a new tab.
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
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="h-full"
            >
              <GlassCard className="flex h-full flex-col p-5 sm:p-6">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="glass-surface flex h-11 w-11 items-center justify-center rounded-xl text-primary">
                      <FiAward className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <Badge variant="neutral" icon={FiCheckCircle}>
                      Verified
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-base font-semibold leading-snug text-text-primary sm:text-lg">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm text-text-secondary">
                    {cert.issuer} &middot;{" "}
                    <span className="text-text-muted">{cert.date}</span>
                  </p>

                  {(cert.credentialUrl || cert.verificationUrl) && (
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View certificate: ${cert.title} from ${cert.issuer}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20 sm:text-sm"
                        >
                          View Certificate
                          <FiExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title} on Credly`}
                          className="inline-flex items-center gap-2 rounded-lg border border-border-glass bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-border-glass-hover hover:text-primary sm:text-sm"
                        >
                          <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                          Credly Verify
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Certificates;
