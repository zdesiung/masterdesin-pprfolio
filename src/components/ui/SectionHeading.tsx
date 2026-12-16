interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-title-01" aria-hidden="true">
        {title}
      </span>
      <h2 className="section-title-02">{title}</h2>
    </div>
  );
}
