/* ============================================================
   PROJECTS (static markup; tilt/glow handled in SiteEffects)
   ============================================================ */
import Image from "next/image";

const GITHUB_URL =
  "https://github.com/Alain-16?tab=overview&from=2026-06-01&to=2026-06-23";

function ViewArrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Selected Work</span>
          <h2>Impact at scale</h2>
          <p>
            Production systems trusted by governments and healthcare providers
            measured by the workflows they replaced and the people they reach.
          </p>
        </div>

        <div className="projects-grid">
          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">
                  AI Engineering · Pharmaceutical Compliance
                </span>

                <h3>Pharmaceutical Document Intelligence System</h3>

                <p className="desc">
                  Designed and developed an AI-powered document intelligence
                  system to simplify the review of complex pharmaceutical
                  supplier and compliance documents. The platform combines
                  document segmentation, intelligent classification, structured
                  information extraction, and automated compliance checks to
                  identify outdated records and critical information. A
                  RAG-powered assistant enables natural-language queries,
                  helping teams retrieve relevant information and review
                  documents more efficiently.
                </p>

                <div className="metric-row">
                  <div className="metric">
                    <span className="big">3</span>
                    <span className="small">
                      intelligent processing
                      <br />
                      stages
                    </span>
                  </div>

                  <div className="metric">
                    <span className="big">RAG</span>
                    <span className="small">
                      source-grounded
                      <br />
                      document search
                    </span>
                  </div>
                </div>

                <div className="stack">
                  <span className="pill">Python / FastAPI</span>
                  <span className="pill">LangChain</span>
                  <span className="pill">PostgreSQL</span>
                  <span className="pill">LLMs & RAG</span>
                  <span className="pill">Document Intelligence</span>
                  <span className="pill">AI Agents</span>
                </div>

                <a
                  className="view"
                  href="https://doc-checker.alain250.ca/login?next=%2Foverview"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>

              <div className="featured-visual has-img">
                <Image
                  src="/doc-checker.png"
                  alt="Pharmaceutical Document Intelligence System interface"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">
                  AI Engineering · E-Commerce Innovation
                </span>

                <h3>Bento AI — Intelligent Shopping Platform</h3>

                <p className="desc">
                  Traditional online shopping expects customers to know exactly
                  what products they need, often requiring hours of research,
                  comparisons, and budget planning. Bento AI reimagines this
                  experience around shopping goals rather than product searches.
                  I designed a multi-agent shopping platform where users
                  describe what they want to accomplish, and specialized AI
                  agents interpret their requirements, discover and evaluate
                  relevant products, and recommend personalized combinations
                  through a budget-aware Smart Basket. The goal is to transform
                  fragmented product research into an intelligent, goal-driven
                  shopping experience.
                </p>

                <div className="metric-row">
                  <div className="metric">
                    <span className="big">3</span>
                    <span className="small">
                      specialized
                      <br />
                      AI agents
                    </span>
                  </div>

                  <div className="metric">
                    <span className="big">Smart</span>
                    <span className="small">
                      budget-aware
                      <br />
                      basket planning
                    </span>
                  </div>
                </div>

                <div className="stack">
                  <span className="pill">Python / FastAPI</span>
                  <span className="pill">Next.js / TypeScript</span>
                  <span className="pill">PostgreSQL</span>
                  <span className="pill">Multi-Agent AI</span>
                  <span className="pill">Anthropic SDK</span>
                  <span className="pill">Product Evaluation</span>
                </div>

                <a
                  className="view"
                  href="https://bento.alain250.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>

              <div className="featured-visual has-img">
                <Image
                  src="/missionpage.png"
                  alt="Bento AI mission-based shopping platform interface"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">Health sector</span>
                <h3>TrueNorth-AI</h3>
                <p className="desc">
                  TrueNorth-AI is an AI agent system I built from scratch. It
                  uses AI to handle what usually makes healthcare frustrating: →
                  Pre-screens symptoms and routes you to the right care → Checks
                  doctor availability and books around your schedule → Explains
                  your medical reports and prescriptions in plain language →
                  Sends proactive follow-ups so nothing falls through the cracks
                </p>
                <div className="metric-row">
                  <div className="metric">
                    <span className="big">99%</span>
                    <span className="small">
                      booking
                      <br />
                      appointment rate
                    </span>
                  </div>
                  <div className="metric">
                    <span className="big">80%</span>
                    <span className="small">
                      faster
                      <br />
                      processing time
                    </span>
                  </div>
                </div>
                <div className="stack">
                  <span className="pill">Python|FastAPI</span>
                  <span className="pill">LangGraph</span>
                  <span className="pill">NextJS</span>

                  <span className="pill">Anthropic SDK</span>
                </div>
                <a
                  className="view"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>
              <div className="featured-visual has-img">
                <Image
                  src="/mainChat.png"
                  alt="School Accreditation Platform interface"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>
          {/* Accreditation */}
          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">Government of Rwanda · NESA</span>

                <h3>
                  National School Inspection & Quality Assurance Platform
                  (QAMIS)
                </h3>

                <p className="desc">
                  Helped engineer a national education quality assurance
                  platform that transformed manual school inspections into
                  streamlined digital workflows. The system automates inspector
                  assignments, assessments, approval processes, and reporting
                  while providing data-driven insights to help education
                  authorities monitor school performance, identify challenges,
                  and make informed decisions.
                </p>

                <div className="metric-row">
                  <div className="metric">
                    <span className="big">50%</span>
                    <span className="small">
                      faster inspection
                      <br />
                      processing
                    </span>
                  </div>

                  <div className="metric">
                    <span className="big">20+</span>
                    <span className="small">
                      inspection forms
                      <br />
                      digitized
                    </span>
                  </div>
                </div>

                <div className="stack">
                  <span className="pill">Java / Spring Boot</span>
                  <span className="pill">PostgreSQL</span>
                  <span className="pill">Workflow Automation</span>
                  <span className="pill">Analytics & Reporting</span>
                </div>

                <a
                  className="view"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>

              <div className="featured-visual has-img">
                <Image
                  src="/schoolaccreditation.png"
                  alt="QAMIS national school inspection and quality assurance platform"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          {/* DSR */}
          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">
                  Government of Rwanda · Eastern Province
                </span>
                <h3>Digital Situation Room</h3>
                <p className="desc">
                  Real-time governance dashboards unifying data across four
                  administrative levels — giving leadership a single live view
                  to make decisions on.
                </p>
                <div className="metric-row">
                  <div className="metric">
                    <span className="big">14+</span>
                    <span className="small">
                      government datasets
                      <br />
                      integrated &amp; live
                    </span>
                  </div>
                  <div className="metric">
                    <span className="big">4</span>
                    <span className="small">
                      administrative
                      <br />
                      levels unified
                    </span>
                  </div>
                </div>
                <div className="stack">
                  <span className="pill">Ruby</span>
                  <span className="pill">DHIS2</span>
                  <span className="pill">Elasticsearch</span>
                  <span className="pill">Logstash</span>
                  <span className="pill">Kibana</span>
                </div>
                <a
                  className="view"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>
              <div className="featured-visual">
                <Image
                  src="/digitalroom2.png"
                  alt="Digital room dashboard"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          {/* EMR */}
          <article className="card proj-featured tilt reveal" data-d="1">
            <div className="featured-inner">
              <div>
                <span className="ctx">
                  Multi-Country · Botswana · Rwanda · Guatemala
                </span>
                <h3>OpenMRS / Bahmni EMR</h3>
                <p className="desc">
                  Stood up electronic medical records from scratch Pharmacy,
                  LIMS, Billing and Imaging modules migrating hundreds of
                  patient records off paper.
                </p>
                <div className="metric-row">
                  <div className="metric">
                    <span className="big">20</span>
                    <span className="small">
                      facilities
                      <br />
                      digitized from paper
                    </span>
                  </div>
                  <div className="metric">
                    <span className="big">3</span>
                    <span className="small">
                      countries
                      <br />
                      deployed across
                    </span>
                  </div>
                </div>
                <div className="stack">
                  <span className="pill">OpenMRS</span>
                  <span className="pill">Bahmni</span>
                  <span className="pill">REST APIs</span>
                  <span className="pill">Multi-Tenant</span>
                </div>
                <a
                  className="view"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View details <ViewArrow />
                </a>
              </div>
              <div className="featured-visual">
                <Image
                  src="/plexilife.png"
                  alt="EMR dashboard"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
