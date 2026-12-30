import type { VerificationStatus } from "../data/portfolio";

interface StatusBadgeProps {
  status: VerificationStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const cls =
    status === "CONFIRMED"
      ? "status-tag status-tag--confirmed"
      : status === "PLANNED"
      ? "status-tag status-tag--planned"
      : "status-tag status-tag--pending";

  return (
    <span className={cls} title={`Verification status: ${status}`}>
      {status}
    </span>
  );
}
