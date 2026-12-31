import Link from "next/link";
import { collections } from "./catalog";
import { ExternalLink, Header, Illustration } from "./components";

export default function Home() {
  return (
    <>
      <Header current="Home" />
      <main id="main">
        <section className="hero">
          <span aria-hidden="true" className="globe" />
          <h1>Data Science.<br />Artificial Intelligence.<br />Applied Analytics.</h1>
          <Link className="explore" href="/projects">
            Explore projects
            <svg aria-hidden="true" width="32" height="22" viewBox="0 0 32 22">
              <path d="M1 11H30M20 1l10 10-10 10" stroke="currentColor" strokeWidth="2.5" fill="none" />
            </svg>
          </Link>
        </section>
        <ul className="collections" aria-label="Project collections">
          {collections.map(({name, icon, homeUrl}) => {
            const label = <><Illustration icon={icon} />{name}</>;
            return (
              <li key={name}>
                {homeUrl ? <ExternalLink url={homeUrl}>{label}</ExternalLink> : <div>{label}</div>}
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
