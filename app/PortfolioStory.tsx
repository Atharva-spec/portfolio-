import { projects, projectDepth, projectStack, skillGroups, topics } from "./portfolio-data";
import Icon from "./Icon";

export default function PortfolioStory({ onAsk }: { onAsk: () => void }) {
  const experience = topics.find((topic) => topic.id === "experience");

  return (
    <div className="story" aria-label="Explore the work in depth">
      {projects.map((project, index) => {
        const featured = index < 2;
        const depth = projectDepth[project.id];
        const stack = projectStack[project.id];

        return (
          <section className={`story-section ${featured ? "story-featured" : "story-secondary"}`} id={`section-${project.id}`} key={project.id}>
            <div className="story-heading"><span className="story-number">0{index + 1} / {featured ? "FEATURED WORK" : "PROJECT"}</span><span className="story-kicker">{project.category}</span></div>
            <h2 className="story-title" tabIndex={-1}>{project.label}</h2>
            <div className="story-body"><p className="story-lead">{project.summary}</p>{featured && <p>{project.detail}</p>}</div>
            {featured ? (
              <>
                {project.id === "hybrid" && <ol className="story-flow" aria-label="Hybrid RAG architecture"><li>Question</li><li>Keyword + vector search</li><li>Fusion + reranking</li><li>Cited answer or refusal</li></ol>}
                <div className="story-depth"><h3>{depth.title}</h3><ol>{depth.points.map((point) => <li key={point}>{point}</li>)}</ol></div>
                <div className="story-stack"><h3>Tech stack</h3><div className="stack-tags">{stack.items.map((item) => <span key={item}>{item}</span>)}</div><a href={stack.url} target="_blank" rel="noopener noreferrer">View repository <Icon name="arrowUpRight" /></a></div>
                {project.id === "hybrid" && <div className="story-facts"><span>OWNERSHIP<br /><strong>Retrieval framework</strong></span><span>DESIGN<br /><strong>Grounded, cited answers</strong></span><span>CURRENT LIMIT<br /><strong>Scanned PDFs need OCR</strong></span></div>}
                {project.id === "plealine" && <div className="story-facts"><span>MY ROLE<br /><strong>Document retrieval</strong></span><span>COLLABORATION<br /><strong>Voice assistant by teammate</strong></span><span>STAGE<br /><strong>Working demo</strong></span></div>}
              </>
            ) : (
              <details className="support-details"><summary>Explore project details <Icon name="arrowUpRight" /></summary><p>{project.detail}</p><h3>{depth.title}</h3><ol>{depth.points.map((point) => <li key={point}>{point}</li>)}</ol><h3>Tech stack</h3>{stack.items.length ? <div className="stack-tags">{stack.items.map((item) => <span key={item}>{item}</span>)}</div> : <p>See the repository for implementation details.</p>}<a href={stack.url} target="_blank" rel="noopener noreferrer">View repository <Icon name="arrowUpRight" /></a></details>
            )}
          </section>
        );
      })}
      <section className="story-section story-about" id="section-profile"><div className="story-heading"><span className="story-number">06 / ABOUT</span></div><h2 className="story-title" tabIndex={-1}>About Atharva</h2><div className="story-body"><p className="story-lead">{topics[0].summary}</p><p>{topics[0].detail}</p></div></section>
      <section className="story-section story-about" id="section-experience"><div className="story-heading"><span className="story-number">07 / EXPERIENCE</span><span>Aug–Oct 2026 · SWE Intern</span></div><h2 className="story-title" tabIndex={-1}>The Reasoning Company</h2><div className="story-body"><p className="story-lead">{experience?.summary}</p><p>{experience?.detail}</p></div><div className="story-facts"><span>SHIPPED<br /><strong>4+ production features</strong></span><span>PLATFORM<br /><strong>iOS + Android</strong></span><span>WORKFLOW<br /><strong>Git + Jira</strong></span></div></section>
      <section className="story-section story-skills" id="section-toolkit"><div className="story-heading"><span className="story-number">08 / SKILLS</span></div><h2 className="story-title" tabIndex={-1}>Skills</h2><div className="skills-grid">{skillGroups.map((group) => <div className="skills-group" key={group.label}><h3>{group.label}</h3><p>{group.context}</p><div className="stack-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
      <section className="story-section story-ask" id="section-ask"><div className="story-heading"><span className="story-number">09 / EXPLORE</span></div><h2 className="story-title" tabIndex={-1}>Want to know more?</h2><p className="story-lead">The live assistant will use Hybrid RAG, the retrieval system I built, to answer questions about my work. Try the preview here.</p><button type="button" className="story-ask-button" onClick={onAsk}>Ask Atharva <Icon name="arrowUpRight" /></button></section>
      <section className="story-section story-connect" id="section-connect"><div className="story-heading"><span className="story-number">10 / CONTACT</span><span>MUMBAI, INDIA</span></div><h2 className="story-title" tabIndex={-1}>Let’s connect.</h2><div className="connect-links"><p className="story-lead">I’m actively looking for Software Engineer and Product Manager opportunities.</p><a href="mailto:atharvsharma401@gmail.com"><strong>Email</strong><Icon name="arrowUpRight" /></a><a href="https://www.linkedin.com/in/atharva-sharma006/" target="_blank" rel="noopener noreferrer"><strong>LinkedIn</strong><Icon name="arrowUpRight" /></a><a href="https://github.com/Atharva-spec" target="_blank" rel="noopener noreferrer"><strong>GitHub</strong><Icon name="arrowUpRight" /></a></div></section>
      </div>
  );
}
