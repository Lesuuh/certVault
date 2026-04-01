import clsx from "clsx";

type Props = {
  status: "valid" | "revoked";
};

export function StatusBadge({ status }: Props) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        status === "valid"
          ? "bg-emerald-100 text-emerald-800"
          : "bg-red-100 text-red-800",
      )}
    >
      {status}
    </span>
  );
}
