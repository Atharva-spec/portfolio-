import { projects, projectDepth, projectDeepDive, projectStack, skillGroups, topics } from "./portfolio-data";
import Image from "next/image";
import Icon from "./Icon";

export default function PortfolioStory({ onAsk, showAsk }: { onAsk: () => void; showAsk: boolean }) {
  const experience = topics.find((topic) => topic.id === "experience");

  return (
    <div className="story" aria-label="Explore the work in depth">
      {projects.map((project, index) => {
        const featured = index < 2;
        const depth = projectDepth[project.id];
        const stack = projectStack[project.id];
        const deepDive = <details className="project-deep-dive"><summary><span className="read-more">Know more</span><span className="read-less">Show less</span><Icon name="arrowUpRight" /></summary>{projectDeepDive[project.id].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</details>;

        return (
          <section className={`story-section ${featured ? "story-featured" : "story-secondary"}`} id={`section-${project.id}`} key={project.id}>
            <div className="story-heading"><span>{featured ? "FEATURED WORK" : "PROJECT"}</span><span className="story-kicker">{project.category}</span></div>
            <h2 className="story-title" tabIndex={-1}>{project.label}</h2>
            <div className="story-body"><p className="story-lead">{project.summary}</p>{featured && <p>{project.detail}</p>}</div>
            {featured ? (
              <>
                <div className="story-depth"><h3>{depth.title}</h3><ul>{depth.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
                <div className="story-stack"><h3>Tech stack</h3><div className="stack-tags">{stack.items.map((item) => <span key={item}>{item}</span>)}</div><a href={stack.url} target="_blank" rel="noopener noreferrer">View repository <Icon name="arrowUpRight" /></a></div>
                {project.id === "hybrid" && <div className="story-facts"><span>OWNERSHIP<br /><strong>Retrieval framework</strong></span><span>DESIGN<br /><strong>Grounded, cited answers</strong></span><span>CURRENT LIMIT<br /><strong>Scanned PDFs need OCR</strong></span></div>}
                {project.id === "plealine" && <div className="story-facts"><span>MY ROLE<br /><strong>Document retrieval</strong></span><span>COLLABORATION<br /><strong>Voice assistant by teammate</strong></span><span>STAGE<br /><strong>Working demo</strong></span></div>}
                {deepDive}
              </>
            ) : (
              <details className="support-details"><summary><span className="read-more">View project</span><span className="read-less">Close project</span><Icon name="arrowUpRight" /></summary><p>{project.detail}</p><h3>{depth.title}</h3><ul>{depth.points.map((point) => <li key={point}>{point}</li>)}</ul><h3>Tech stack</h3>{stack.items.length ? <div className="stack-tags">{stack.items.map((item) => <span key={item}>{item}</span>)}</div> : <p>See the repository for implementation details.</p>}<a href={stack.url} target="_blank" rel="noopener noreferrer">View repository <Icon name="arrowUpRight" /></a>{deepDive}</details>
            )}
          </section>
        );
      })}
      <section className="story-section story-about" id="section-profile"><h2 className="story-title" tabIndex={-1}>About Atharva</h2><div className="story-body"><p className="story-lead">{topics[0].summary}</p><p>{topics[0].detail}</p><p>During my software engineering internship at The Reasoning Company, I shipped more than four production features for iOS and Android, worked through cross-platform issues, and collaborated with engineers using Git and Jira.</p><p>Outside my internship, I built Hybrid RAG as my own retrieval framework and collaborated on plealine. I focused on document retrieval for plealine while my teammate built its voice assistant. These experiences have helped me grow across product development, backend systems, and mobile engineering.</p></div></section>
      <section className="story-section story-about" id="section-experience"><div className="story-heading"><span>Aug–Oct 2026 · SWE Intern</span></div><h2 className="story-title" tabIndex={-1}>The Reasoning Company</h2><div className="story-body"><p className="story-lead">{experience?.summary}</p><p>{experience?.detail}</p></div><div className="story-facts"><span>SHIPPED<br /><strong>4+ production features</strong></span><span>PLATFORM<br /><strong>iOS + Android</strong></span><span>WORKFLOW<br /><strong>Git + Jira</strong></span></div></section>
      <section className="story-section story-skills" id="section-toolkit"><h2 className="story-title" tabIndex={-1}>Skills</h2><div className="skills-grid">{skillGroups.map((group) => <div className="skills-group" key={group.label}><h3>{group.label}</h3><p>{group.context}</p><div className="stack-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
      {showAsk && <section className="story-section story-ask" id="section-ask"><h2 className="story-title" tabIndex={-1}>Want to know more?</h2><p className="story-lead">Ask about my projects, experience, or skills. The portfolio assistant shares curated answers about my work.</p><button type="button" className="story-ask-button" onClick={onAsk}>Ask Atharva <Icon name="arrowUpRight" /></button></section>}
      <section className="story-section story-connect" id="section-connect"><div className="story-heading"><span>MUMBAI, INDIA</span></div><div className="connect-intro"><h2 className="story-title" tabIndex={-1}>Let’s connect.</h2><div className="connect-portrait-frame"><Image className="connect-portrait" src="/atharva-portrait.jpg" alt="Portrait of Atharva Sharma" width={704} height={1472} sizes="(max-width: 800px) 70vw, 320px" /></div><p className="connect-name">Atharva Sharma</p></div><div className="connect-links"><p className="story-lead">I’m actively looking for Software Engineer and Product Manager opportunities.</p><a href="mailto:atharvsharma401@gmail.com"><strong>Email</strong><Icon name="arrowUpRight" /></a><a href="https://www.linkedin.com/in/atharva-sharma006/" target="_blank" rel="noopener noreferrer"><strong>LinkedIn</strong><Icon name="arrowUpRight" /></a><a href="https://github.com/Atharva-spec" target="_blank" rel="noopener noreferrer"><strong>GitHub</strong><Icon name="arrowUpRight" /></a></div></section>
      </div>
  );
}
