interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status.toUpperCase();

  let badgeClass = 'badge';
  if (normalized === 'AVAILABLE' || normalized === 'COMPLETED') {
    badgeClass = 'badge badge-success';
  } else if (normalized === 'RENTED' || normalized === 'ACTIVE') {
    badgeClass = 'badge badge-warning';
  } else if (normalized === 'MAINTENANCE' || normalized === 'CANCELLED') {
    badgeClass = 'badge badge-danger';
  }

  return <span className={badgeClass}>{status}</span>;
}

export default StatusBadge;