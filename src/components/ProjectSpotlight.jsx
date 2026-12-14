import { useState } from "react";
import { imageUrl, projects } from "../portfolio";
import Icon from "./Icon";

const spotlight = projects.filter((project) => project.url).slice(0, 3);

export default function ProjectSpotlight({ onInquire }) {
  const [index, setIndex] = useState(0);
  const project = spotlight[index];
  const poster = project.spotlightArt;
  const move = (offset) => setIndex((current) => (current + offset + spotlight.length) % spotlight.length);
  return (
    <figure className="spotlight" aria-label="Featured project showcase">
      <div className="spotlight-label mono"><span>Project spotlight</span><span>{String(index + 1).padStart(2, "0")} / {String(spotlight.length).padStart(2, "0")}</span></div>
      <a className="spotlight-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} (opens in a new tab)`}>
        <div className={`spotlight-art ${poster ? "poster" : "product-shot"} ${project.tone}`}>
          <img src={imageUrl(poster || project.image)} alt={poster ? "" : `${project.name} interface`} width="760" height="470" />
          {poster && <div className="poster-type" aria-hidden="true"><span className="mono">{project.category} &nbsp; / &nbsp; Project illustration</span><strong>{project.name}<span>.</span></strong></div>}
          <span className="spotlight-open"><Icon name="diagonal" size={18} /></span>
        </div>
      </a>
      <figcaption className="spotlight-caption">
        <div>
          <strong aria-live="polite" aria-atomic="true">{project.name}</strong>
          <a className="spotlight-inquiry" href="#contactus" onClick={() => onInquire(`A project like ${project.name}`)} aria-label={`Discuss a project like ${project.name}`}>Discuss a similar build <Icon name="arrow" size={13} /></a>
        </div>
        <div className="spotlight-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous featured project"><Icon name="back" size={16} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next featured project"><Icon name="arrow" size={16} /></button>
        </div>
      </figcaption>
    </figure>
  );
}
