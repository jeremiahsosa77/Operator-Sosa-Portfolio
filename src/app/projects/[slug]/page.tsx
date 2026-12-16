import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Preview, Actions, Diagram } from "@/components/projects/Briefing";
import { Caption } from "@/components/ui";
import { metadata as makeMeta, origin, person, schema } from "@/lib/site";
import { projects } from "@/data/projects";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function lookup(props: Props) {
  const { slug } = await props.params;
  const item = projects.find((p) => p.slug === slug);
  if (!item) notFound();
  return item;
}
export async function generateMetadata(props: Props) {
  const project = await lookup(props);
  return makeMeta(
    "/projects/" + project.slug,
    project.name + " · Case study",
    project.description,
  );
}
export default async function CaseStudy(props: Props) {
  const p = await lookup(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="page study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schema({
            "@type": "CreativeWork",
            name: p.name,
            description: p.description,
            author: person,
            url: new URL("/projects/" + p.slug, origin).href,
            sameAs: p.github,
          }),
        }}
      />
      <div className="case-nav">
        <Link href="/projects">
          <ArrowLeft size={17} /> All projects
        </Link>
        <Link href={"/projects/" + next.slug}>
          Next · {next.name}
          <ArrowRight size={17} />
        </Link>
      </div>
      <div className="study-intro">
        <div>
          <div className="index accent">
            {p.category}
            {" // "}
            {p.status}
          </div>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <div className="byline">{p.role}</div>
          <Actions project={p} detail />
        </div>
        <Preview project={p} detail />
      </div>
      <div className="case-copy">
        <div>
          {[
            ["Problem", p.problem],
            ["Solution", p.solution],
            ["Engineering decision", p.challenge],
            ["Outcome", p.outcome],
          ].map(([name, text]) => (
            <section key={name}>
              <Caption>{name}</Caption>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <aside className="panel">
          <Caption>Stack</Caption>
          <div className="tags">
            {p.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Caption>Features</Caption>
          <ul>
            {p.features.map((t) => (
              <li key={t}>
                <Check size={16} />
                {t}
              </li>
            ))}
          </ul>
          <Caption>Architecture</Caption>
          <Diagram steps={p.architecture} />
        </aside>
      </div>
    </article>
  );
}
