import { collections } from "../catalog";
import { ExternalLink, Header, Illustration } from "../components";

export const metadata = {
  title: "Projects",
  description: "The KJ AI Labs project directory for NCAA Tournament, Quant Lab, Legal Lab and Applied AI.",
};

export default function Projects() {
  return (
    <>
      <Header current="Projects" />
      <main id="main" className="directory">
        <h1>Projects</h1>
        {collections.map(({name, icon, projects}) => (
          <section key={name} aria-labelledby={icon}>
            <h2 id={icon}><Illustration icon={icon} />{name}</h2>
            <ul>
              {projects.toSorted((a,b) => a.name.localeCompare(b.name, "en")).map(project => (
                <li key={project.name}>
                  {project.url ? (
                    <ExternalLink url={project.url}>
                      {project.name}
                      <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
                        <path d="M2 18 18 2M5 2h13v13" stroke="currentColor" strokeWidth="2.2" fill="none" />
                      </svg>
                    </ExternalLink>
                  ) : project.name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
