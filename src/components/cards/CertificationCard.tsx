import { FaExternalLinkAlt } from "react-icons/fa";
import { TCertification } from "@/types/types";

const CertificationCard = ({ certification }: { certification: TCertification }) => (
  <article className="glass flex h-full flex-col rounded-2xl border border-black/5 p-6 dark:border-white/5">
    <div className="mb-4 flex items-start justify-between gap-4">
      <h3 className="text-lg font-bold text-accent">{certification.title}</h3>
      <a href={certification.link} target="_blank" rel="noreferrer" aria-label={`Verify ${certification.title}`} className="text-accent"><FaExternalLinkAlt /></a>
    </div>
    <p className="text-sm font-semibold">{certification.issuer}</p>
    <p className="mb-4 text-xs text-muted-foreground">{certification.issuedOn}</p>
    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{certification.description}</p>
    <div className="mt-auto flex flex-wrap gap-2">{certification.skills.map((skill) => <span key={skill} className="rounded border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">{skill}</span>)}</div>
  </article>
);
export default CertificationCard;
