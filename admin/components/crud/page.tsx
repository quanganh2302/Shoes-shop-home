export const panel = "rounded-[10px] border border-[#e0e3eb] bg-white";

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1600px] space-y-5 px-5 py-8 sm:px-8 lg:px-10">{children}</div>;
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#1a212d]">{title}</h1>
        {description && <p className="mt-2 text-sm text-[#68708d]">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
