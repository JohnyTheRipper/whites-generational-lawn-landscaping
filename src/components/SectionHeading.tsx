type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left"
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-forest">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-black tracking-normal text-brand-forestDark sm:text-4xl">
        {title}
      </h2>
      {children ? <div className="mt-4 text-base leading-7 text-slate-600">{children}</div> : null}
    </div>
  );
}
