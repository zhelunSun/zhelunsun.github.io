import Image from "next/image";
import { projects, sideProject } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section-spacing section-container">
      <h2 className="section-title">Selected work</h2>
      {projects.map(project => (
        <article key={project.careerId} className="work-entry">
          <h3>{project.title}</h3>
          <div>
            <p>{project.description}</p>
            <div className="work-links">
              {project.links.map(link => (
                <a key={link.href} href={link.href} aria-label={project.title + " · " + link.label}>{link.label}</a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function SideProject() {
  return (
    <section className="section-container section-spacing">
      <h2 className="section-title">Side project</h2>
      <div className="side-layout">
        <a href={sideProject.url}>
          <Image src={sideProject.image} alt="Skill Factory" width={2170} height={725} className="rounded-lg" />
        </a>
        <div>
          <p>{sideProject.description}</p>
          <div className="work-links"><a href={sideProject.url}>Skill Factory on GitHub</a></div>
        </div>
      </div>
    </section>
  );
}
