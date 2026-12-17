import { ArrowUpRight } from "lucide-react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{index}</span><i />{eyebrow}</div>
      <div className="section-title-row">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : <ArrowUpRight className="section-arrow" size={24} />}
      </div>
    </div>
  );
}
