
interface PageHeadingProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeading({
  title,
  description,
  children,
}: PageHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-brand-navy">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-brand-slate">
            {description}
          </p>
        )}
      </div>

      {children && (
        <div className="flex items-center gap-2">
          {children}
        </div>
      )}
    </div>
  );
}
