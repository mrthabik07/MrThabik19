import { profile as p } from "@/data/profile";

/** Real, crawlable and screen-reader text. The canvas film is decorative; this carries the same facts. */
export function SeoContent() {
  return (
    <div className="sr-only">
      <main id="content">
        <h1>{p.name} — {p.role}</h1>
        <p>{p.description}</p>
        <h2>About</h2>
        <ul>{p.about.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>Skills</h2>
        <ul>{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        <h2>Projects</h2>
        <p>{p.project.title}: {p.project.detail}</p>
        <h2>Experience</h2>
        <p>{p.experience.title}, {p.experience.company}, {p.experience.detail}, {p.experience.period}.</p>
        <p>{p.internship}</p>
        <h2>Education</h2>
        <p>{p.education}</p>
        <p>{p.certificate}</p>
        <h2>Contact</h2>
        <p>Based in {p.location}. Website: <a href={p.site}>{p.site}</a></p>
        {p.contact.email && <p><a href={`mailto:${p.contact.email}`}>{p.contact.email}</a></p>}
      </main>
    </div>
  );
}
