import { useState } from "react";
import { imageUrl, projects } from "../portfolio";
import Icon from "./Icon";
import ProductDemos from "./ProductDemos";

function ProjectCard({ project, index }) {
  const { name, description, image, category, stack, url, tone } = project;
  const number = String(index + 1).padStart(2, "0");
  const href = url || (project.cover ? undefined : imageUrl(image));
  const Container = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noreferrer", "aria-label": `${url ? "Open" : "View snapshot of"} ${name} (opens in a new tab)` } : {};
  return (
    <article className="project-card">
      <Container className="project-content" {...linkProps}>
        <div className={`project-plate ${tone}`}>
          <span className="plate-tag mono">FIG / {number}</span>
          <span className="plate-cross" aria-hidden="true">+</span>
          {project.cover ? <img className="project-cover" src={imageUrl(image)} alt={project.imageAlt} width="720" height="320" loading="lazy" /> : <div className="browser-frame">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{category}</span></div>
            <img src={imageUrl(image)} alt={`${name} interface`} loading="lazy" decoding="async" width="1280" height="645" />
          </div>}
        </div>
        <div className="project-body">
          <p className="project-meta mono">{category}<span>/</span>{stack}</p>
          <div className="project-title"><h3>{name}</h3>{href && <span className="round-arrow"><Icon name="diagonal" /></span>}</div>
          <p className="description">{description}</p>
          {!url && href && <span className="snapshot-label mono">Project snapshot</span>}
        </div>
      </Container>
    </article>
  );
}

export default function Projects({ onInquire }) {
  const [all, setAll] = useState(false);
  const visible = all ? projects : projects.slice(0, 2);
  return (
    <section id="blog" className="section wrap ruled">
      <div className="section-top">
        <div><p className="eyebrow"><span>02</span> / Project index</p><h2>Selected <em>work.</em></h2></div>
        <button className="archive-toggle" type="button" aria-expanded={all} aria-controls="project-grid" onClick={() => setAll(!all)}>
          {all ? "Show featured" : "All projects"}<span className="count mono">{all ? "02" : projects.length}</span><Icon name={all ? "minus" : "plus"} size={14} />
        </button>
      </div>
      <div className={all ? "project-grid archive-grid" : "project-grid"} id="project-grid">
        {visible.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
      </div>
      <ProductDemos onInquire={onInquire} />
    </section>
  );
}
