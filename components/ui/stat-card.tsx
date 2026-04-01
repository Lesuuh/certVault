type Props = {
  label: string;
  value: string | number;
  helper?: string;
};

export function StatCard({ label, value, helper }: Props) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 transition hover:shadow-md hover:ring-slate-200/80">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
      <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</h3>
      {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
    </article>
  );
}
