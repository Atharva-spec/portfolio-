import { projects, projectDepth, projectStack, skillGroups, topics } from "./portfolio-data";

export default function PortfolioStory({ onAsk }: { onAsk: () => void }) {
  return (
    <div className="story" aria-label="Explore the work in depth">
        {projects.map((project, index) => (
          <section className="story-section" id={`section-${project.id}`} key={project.id}>
            <div className="story-heading"><span className="story-number">0{index + 1} / PROJECT</span><span className="story-kicker">{project.category}</span></div>
            <h2 className="story-title">{project.label}</h2>
            <div className="story-body"><p className="story-lead">{project.summary}</p><p>{project.detail}</p></div>
            <div className="story-depth"><h3>{projectDepth[project.id].title}</h3><ol>{projectDepth[project.id].points.map((point) => <li key={point}>{point}</li>)}</ol></div>
            <div className="story-stack"><h3>Tech stack</h3>{projectStack[project.id].items.length ? <div className="stack-tags">{projectStack[project.id].items.map((item) => <span key={item}>{item}</span>)}</div> : <p>See the repository for implementation details.</p>}<a href={projectStack[project.id].url} target="_blank" rel="noopener noreferrer">View repository ↗</a></div>
            {project.id === "hybrid" && <div className="story-facts"><span>01 / Search<br /><strong>Keyword + vector</strong></span><span>02 / Ranking<br /><strong>RRF + cross-encoder</strong></span><span>03 / Answer<br /><strong>Citations + confidence gate</strong></span></div>}
            {project.id === "plealine" && <div className="story-facts"><span>MY ROLE<br /><strong>Document retrieval</strong></span><span>COLLABORATION<br /><strong>Voice assistant by collaborator</strong></span><span>PRODUCT<br /><strong>Legal document intelligence</strong></span></div>}
          </section>
        ))}
        <section className="story-section story-about" id="section-profile"><div className="story-heading"><span className="story-number">06 / ABOUT</span></div><h2 className="story-title">About Atharva</h2><div className="story-body"><p className="story-lead">{topics[0].summary}</p><p>{topics[0].detail}</p></div></section>
        <section className="story-section story-about" id="section-experience"><div className="story-heading"><span className="story-number">07 / EXPERIENCE</span></div><h2 className="story-title">The Reasoning Company</h2><div className="story-body"><p className="story-lead">{topics.find((topic) => topic.id === "experience")?.summary}</p><p>{topics.find((topic) => topic.id === "experience")?.detail}</p></div></section>
        <section className="story-section story-skills" id="section-toolkit"><div className="story-heading"><span className="story-number">08 / SKILLS</span></div><h2 className="story-title">Skills</h2><div className="skills-grid">{skillGroups.map((group) => <div className="skills-group" key={group.label}><h3>{group.label}</h3><div className="stack-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
        <section className="story-section story-ask" id="section-ask"><div className="story-heading"><span className="story-number">09 / EXPLORE</span></div><h2 className="story-title">Want to know more?</h2><p className="story-lead">The live assistant will use Hybrid RAG, the retrieval system I built, to answer questions about my work. Try the preview here.</p><button type="button" className="story-ask-button" onClick={onAsk}>Ask Atharva <span>↗</span></button></section>
        <section className="story-section story-connect" id="section-connect"><div className="story-heading"><span className="story-number">10 / CONTACT</span><span>MUMBAI, INDIA</span></div><h2 className="story-title">Let’s connect.</h2><div className="connect-links"><a href="mailto:atharvsharma401@gmail.com"><strong>Email</strong><span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/atharva-sharma006/" target="_blank" rel="noopener noreferrer"><strong>LinkedIn</strong><span aria-hidden="true">↗</span></a><a href="https://github.com/Atharva-spec" target="_blank" rel="noopener noreferrer"><strong>GitHub</strong><span aria-hidden="true">↗</span></a></div></section>
      </div>
  );
}
