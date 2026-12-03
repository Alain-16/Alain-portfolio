/* ============================================================
   ABOUT (headshot + bio)
   ============================================================ */
import Image from "next/image";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div className="brand-art reveal" aria-label="Photo of Alain Mugisha">
          <Image
            src="/alain.jpeg"
            alt="Alain Mugisha"
            fill
            sizes="(max-width: 900px) 380px, 40vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <div className="about-bio">
          <span className="eyebrow reveal">About</span>
          <p className="lead reveal" data-d="1">
            I build intelligent software, hardware, data systems, and AI-powered
            solutions that solve complex business problems, automate workflows,
            and help organizations make smarter decisions.
          </p>

          <p className="reveal" data-d="2">
            Over the past 4+ years, I&apos;ve helped build and deploy enterprise
            systems across government, education, and healthcare — from
            Rwanda&apos;s national school inspection and quality assurance
            platform to electronic health record implementations in Rwanda,
            Botswana, and Guatemala. Across these projects, my focus has been
            turning complex, manual processes into reliable digital systems that
            connect people, streamline operations, and enable better decisions.
          </p>

          <p className="reveal" data-d="2">
            Today, based in Canada, I bring that international experience into
            software&hardware engineering, data engineering, and applied AI. I
            combine production software expertise with intelligent automation to
            help organizations modernize their operations, connect fragmented
            systems, and turn ambitious ideas into practical, scalable
            solutions.
          </p>

          <div className="badges reveal" data-d="3">
            <span className="badge">
              <span className="b-dot"></span> UBC | BSc Computer Science
            </span>
            <span className="badge">
              <span className="b-dot"></span> AWS Solution Architect
            </span>
            <span className="badge">
              <span className="b-dot"></span> IBM data analyst Certified
            </span>
            <span className="badge">
              <span className="b-dot"></span> Microsoft Azure
            </span>
          </div>

          <div className="about-meta reveal" data-d="3">
            <div>
              <span className="k">Based in</span>
              <span className="v">Canada, BC 🇨🇦</span>
            </div>
            <div>
              <span className="k">Experience</span>
              <span className="v">4+ Years Production</span>
            </div>
            <div>
              <span className="k">Sectors</span>
              <span className="v">Gov · Health · Edu</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
