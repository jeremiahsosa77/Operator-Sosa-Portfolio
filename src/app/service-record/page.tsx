import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import { profile, experience, certifications } from "@/data/profile";
import { SectionTitle, Resume, Caption } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
export const metadata = makeMeta(
  "/service-record",
  "Service record · About",
  "Jeremiah Sosa’s computer engineering studies at UTSA, software engineering work, research and leadership.",
);
export default function About() {
  return (
    <div className="page">
      <SectionTitle index={1} />
      <div className="record">
        <aside className="bio panel">
          <div className="portrait">
            <Image
              loading="eager"
              unoptimized
              width={1024}
              height={1536}
              src="/images/front.webp"
              alt="Jeremiah’s operator avatar"
            />
          </div>
          <h2>{profile.name}</h2>
          <div className="index accent">{profile.role}</div>
          <p>
            {profile.intro} I’m interested in how a forecast, a recommendation
            or a dashboard can help someone make a better decision.
          </p>
          <Resume />
        </aside>
        <div className="record-main">
          <section className="education">
            <GraduationCap size={32} />
            <div>
              <div className="index">
                Education &nbsp; // &nbsp; In progress
              </div>
              <h2>{profile.degree}</h2>
              <p>{profile.university}</p>
            </div>
          </section>
          <section id="experience">
            <Caption>Experience & leadership</Caption>
            <ol className="timeline">
              {experience.map((entry) => (
                <li key={entry.team}>
                  <h3>{entry.role}</h3>
                  <div>
                    {entry.team}{" "}
                    {entry.url && (
                      <Link href={entry.url}>
                        Case study <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </div>
                  <p>{entry.detail}</p>
                </li>
              ))}
            </ol>
          </section>
          <Caption>Professional interests</Caption>
          <div className="tags">
            {profile.interests.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <section className="certificates">
            <Caption>Certifications</Caption>
            {certifications.length ? (
              certifications.map((c) => (
                <p key={c.title}>
                  {c.title} · {c.status}
                </p>
              ))
            ) : (
              <p>
                No certifications listed.{" "}
                <Link href="/projects">
                  Explore my project work instead <ArrowUpRight size={15} />
                </Link>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
