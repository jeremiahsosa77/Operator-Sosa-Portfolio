import { SectionTitle, Socials, Resume, Caption } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
import ContactForm from "@/components/contact/ContactForm";
import { Radio } from "lucide-react";
export const metadata = makeMeta(
  "/contact",
  "Comms · Contact",
  "Contact Jeremiah Sosa, connect on LinkedIn, see his code on GitHub or download his résumé.",
);
export default function Comms() {
  return (
    <div className="page">
      <SectionTitle index={6} />
      <div className="contact split">
        <section>
          <div className="beacon">
            <i />
            <i />
            <i />
            <Radio size={48} strokeWidth={1.4} />
          </div>
          <h2>Jeremiah Sosa</h2>
          <div className="index accent">Software Engineer</div>
          <p>
            Have a role, a research question or a project in mind? Tell me what
            you’re building and where I can help.
          </p>
          <Socials />
          <Resume />
        </section>
        <section className="panel">
          <Caption>Compose message</Caption>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
