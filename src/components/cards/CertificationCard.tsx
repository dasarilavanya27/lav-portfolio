import Image from "next/image";
import { FaAws, FaExternalLinkAlt, FaStripe } from "react-icons/fa";

import { profile } from "@/data/data";
import { TCertification } from "@/types/types";

interface CertificationCardProps {
	certification: TCertification;
}

const CertificationCard: React.FC<CertificationCardProps> = ({ certification }) => {
	const {
		title,
		description,
		skills,
		issuer,
		issuerLink,
		issuedOn,
		image,
		link,
		credentialNumber,
	} = certification;
	const isStripe = issuer.includes("Stripe");

	return (
		<article className="glass flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(118,86,214,0.15)] dark:hover:shadow-[0_10px_30px_rgba(182,156,255,0.2)] dark:border-white/5">
			<a
				href={link}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={`View ${title} credential`}
				className="relative block h-64 overflow-hidden bg-white text-slate-900 sm:h-72"
			>
				{image && (
					<Image
						src={image}
						alt={`${title} badge`}
						width={160}
						height={160}
						className="absolute left-[9%] top-[10%] h-14 w-14 object-contain sm:h-16 sm:w-16"
					/>
				)}
				<div className="absolute left-1/2 top-[31%] w-[78%] -translate-x-1/2 text-center">
					<p className={`mb-2 text-lg font-bold sm:text-xl ${isStripe ? "text-[#635BFF]" : "text-[#232F3E]"}`}>
						{isStripe ? "Stripe Certified" : "AWS Certified"}
					</p>
					<p className="text-xs font-medium sm:text-sm">{title}</p>
					<p className="mt-2 text-sm font-bold sm:text-base">{profile.name}</p>
				</div>
				{(credentialNumber || issuedOn) && (
					<div className="absolute bottom-5 left-[9%] text-[10px] leading-relaxed text-slate-600 sm:text-xs">
						{credentialNumber && <p>Credential # {credentialNumber}</p>}
						{issuedOn && <p>Issued on {issuedOn}</p>}
					</div>
				)}
				<div className="absolute bottom-0 right-0 h-12 w-32 bg-gradient-to-r from-cyan-300 via-blue-600 to-violet-500 [clip-path:polygon(24%_40%,100%_0,100%_100%,0_100%)] sm:h-16 sm:w-40" />
			</a>

			<div className="flex flex-1 flex-col p-6 md:p-7">
				<div className="mb-4 flex items-start justify-between gap-4">
					<h3 className="text-lg font-bold leading-snug text-accent sm:text-xl">
						{title}
					</h3>
					<a
						href={link}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`Verify ${title}`}
						className="shrink-0 pt-1 text-accent transition-colors hover:text-foreground"
					>
						<FaExternalLinkAlt />
					</a>
				</div>

				<div className="mb-5 flex items-center gap-3 border-l-2 border-accent/30 py-1 pl-3">
					<div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm ${isStripe ? "border-[#635BFF]/20 bg-[#635BFF]/10 text-[#635BFF]" : "border-[#FF9900]/20 bg-[#FF9900]/10 text-[#FF9900]"}`}>
						{isStripe ? <FaStripe size={27} title="Stripe" /> : <FaAws size={24} title="AWS" />}
					</div>
					<div className="flex flex-col">
						<a href={issuerLink} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-foreground hover:text-accent">
							{issuer}
						</a>
						{issuedOn && <span className="text-sm text-muted-foreground">{issuedOn}</span>}
					</div>
				</div>

				{description && <p className="mb-5 text-base leading-relaxed text-muted-foreground">{description}</p>}

				<div className="mt-auto flex flex-wrap gap-2">
					{skills.map((skill) => (
						<span key={skill} className="rounded border border-accent/20 bg-accent/10 px-2.5 py-1 text-xs font-mono text-accent">
							{skill}
						</span>
					))}
				</div>
			</div>
		</article>
	);
};

export default CertificationCard;
