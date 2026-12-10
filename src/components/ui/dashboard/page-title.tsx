
interface PageTitleProps {
  title: string;
  description: string;
  eyebrow?: string;
  children?: React.ReactNode;
}

export function PageTitle({
  title,
  description,
  eyebrow,
  children,
}: PageTitleProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-teal">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-slate">
          {description}
        </p>
      </div>

      {children && (
        <div className="flex shrink-0 items-center gap-2">
          {children}
        </div>
      )}
    </div>
  );
}
