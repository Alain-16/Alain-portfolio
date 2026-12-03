/* ============================================================
   SKILLS (static markup; chip -> project highlight in SiteEffects)
   ============================================================ */
export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Tech Stack</span>
          <h2>The tools behind the systems</h2>
          <p>
            However, The tech industry keeps bringing new tools thats why i keep
            learning new tools.
          </p>
        </div>

        <div className="skill-groups" id="skillGroups">
          {/* Programming Languages */}
          <div className="skill-cat reveal">
            <h4>
              Programming Languages <span className="n">05</span>
            </h4>
            <div className="chips">
              <span className="chip">Java</span>
              <span className="chip">Python</span>
              <span className="chip">SQL</span>
              <span className="chip">JavaScript</span>
              <span className="chip">C#</span>
            </div>
          </div>

          {/* Backend Development & APIs */}
          <div className="skill-cat reveal" data-d="1">
            <h4>
              Backend Development &amp; APIs <span className="n">08</span>
            </h4>
            <div className="chips">
              <span className="chip">Spring Boot</span>
              <span className="chip">FastAPI</span>
              <span className="chip">Django</span>
              <span className="chip">Node.js</span>
              <span className="chip">NestJS</span>
              <span className="chip">.NET</span>
              <span className="chip">REST API Development</span>
              <span className="chip">Third-Party System Integration</span>
            </div>
          </div>

          {/* Frontend Development */}
          <div className="skill-cat reveal">
            <h4>
              Frontend Development <span className="n">04</span>
            </h4>
            <div className="chips">
              <span className="chip">Next.js</span>
              <span className="chip">React</span>
              <span className="chip">React Native</span>
              <span className="chip">WordPress</span>
            </div>
          </div>

          {/* Databases */}
          <div className="skill-cat reveal" data-d="1">
            <h4>
              Databases <span className="n">06</span>
            </h4>
            <div className="chips">
              <span className="chip">PostgreSQL</span>
              <span className="chip">MySQL</span>
              <span className="chip">SQLite</span>
              <span className="chip">Supabase</span>
              <span className="chip">Relational Database Design</span>
              <span className="chip">SQL Querying</span>
            </div>
          </div>

          {/* AI Engineering & Agentic Systems */}
          <div className="skill-cat reveal">
            <h4>
              AI Engineering &amp; Agentic Systems
              <span className="n">10</span>
            </h4>
            <div className="chips">
              <span className="chip">LangChain</span>
              <span className="chip">LangGraph</span>
              <span className="chip">LLM Integration</span>
              <span className="chip">AI Agents</span>
              <span className="chip">Tool Calling</span>
              <span className="chip">Workflow Automation</span>
              <span className="chip">External API Integration</span>
              <span className="chip">OpenAI SDK</span>
              <span className="chip">Anthropic SDK</span>
              <span className="chip">Prompt Engineering</span>
            </div>
          </div>

          {/* Machine Learning & Deep Learning */}
          <div className="skill-cat reveal" data-d="1">
            <h4>
              Machine Learning &amp; Deep Learning
              <span className="n">06</span>
            </h4>
            <div className="chips">
              <span className="chip">Scikit-learn</span>
              <span className="chip">XGBoost</span>
              <span className="chip">LightGBM</span>
              <span className="chip">PyTorch</span>
              <span className="chip">TensorFlow</span>
              <span className="chip">Model Training &amp; Fine-Tuning</span>
            </div>
          </div>

          {/* Data Engineering & Analytics */}
          <div className="skill-cat reveal">
            <h4>
              Data Engineering &amp; Analytics
              <span className="n">09</span>
            </h4>
            <div className="chips">
              <span className="chip">ETL/ELT Pipelines</span>
              <span className="chip">Data Warehousing</span>
              <span className="chip">Data Lakes</span>
              <span className="chip">Data Processing</span>
              <span className="chip">Pandas</span>
              <span className="chip">NumPy</span>
              <span className="chip">Power BI</span>
              <span className="chip">Data Visualization</span>
              <span className="chip">ELK Stack</span>
            </div>
          </div>

          {/* Cloud & DevOps */}
          <div className="skill-cat reveal" data-d="1">
            <h4>
              Cloud &amp; DevOps <span className="n">07</span>
            </h4>
            <div className="chips">
              <span className="chip">AWS (EC2, ECR)</span>
              <span className="chip">Terraform</span>
              <span className="chip">Docker</span>
              <span className="chip">CI/CD Pipelines</span>
              <span className="chip">Git</span>
              <span className="chip">GitHub</span>
              <span className="chip">Google Cloud</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
