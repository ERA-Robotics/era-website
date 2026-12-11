import Link from "next/link";

type Props = {
  title: string;
  href?: string;
  linkLabel?: string;
};

export default function SectionHead({ title, href, linkLabel }: Props) {
  return (
    <div className="sw-head">
      <h2 className="sw-title">{title}</h2>
      {href && linkLabel && (
        <Link href={href} className="arrow-link">
          {linkLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
