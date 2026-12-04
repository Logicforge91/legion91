import { Reveal, SectionHeading, Spotlight } from '../components/shared/ui';
import { projects } from '../data/portfolio';
import '../styles/sections/TestimonialsSection.css';

const featuredSlugs = [
  'care-access-platform',
  'fintech-ledger-workflow',
  'java-workflow-orchestrator',
  'school-admissions-workflow',
  'payment-provider-integrations',
  'rest-api-audit',
];

const caseStudies = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean);

const engineeringLenses = {
  'care-access-platform': {
    focus: 'Privacy-aware access and fast retrieval',
    practice: 'Keep patient, appointment, and staff workflows organized around clear role boundaries.',
  },
  'fintech-ledger-workflow': {
    focus: 'Traceable states and reconciliation',
    practice: 'Treat payment events, ledger state, and operator visibility as one accountable workflow.',
  },
  'java-workflow-orchestrator': {
    focus: 'Explicit transitions and audit history',
    practice: 'Model approvals, assignments, deadlines, and notifications as controlled domain behavior.',
  },
  'school-admissions-workflow': {
    focus: 'Visible status and review handoffs',
    practice: 'Organize application review, document checks, decisions, and enrollment in one workflow.',
  },
  'payment-provider-integrations': {
    focus: 'Safe callbacks and reconciliation',
    practice: 'Handle provider events, retries, and transaction state through explicit boundaries.',
  },
  'rest-api-audit': {
    focus: 'Consistent contracts and visibility',
    practice: 'Review conventions, validation, authorization, errors, pagination, and observability together.',
  },
};

export default function TestimonialsSection() {
  return (
    <section id="impact" className="testimonials-section work-style-section" aria-labelledby="workStyleTitle">
      <div className="site-container">
        <SectionHeading
          eyebrow="Engineering lens"
          id="workStyleTitle"
          title="Turning backend complexity into dependable product behavior."
        >
          A few patterns guide how I approach workflow-heavy products—grounded in the domains and systems explored throughout this portfolio.
        </SectionHeading>
        <div className="testimonial-rail work-style-grid">
          {caseStudies.map((project, index) => {
            const lens = engineeringLenses[project.slug];

            return (
              <Reveal key={project.slug}>
                <Spotlight className="testimonial-card work-style-card impact-card">
                  <div className="work-style-top">
                    <span>CASE 0{index + 1} / {project.category}</span>
                    <i className={`bi ${project.icon}`} aria-hidden="true" />
                  </div>
                  <div className="impact-card__body">
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                  </div>
                  <div className="impact-card__lens">
                    <span>What I optimize for</span>
                    <strong>{lens.focus}</strong>
                    <p>{lens.practice}</p>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
