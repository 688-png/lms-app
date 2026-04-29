import "./badge.css";

interface BadgeProps {
  children: React.ReactNode;
  variant?: string;
}

export default function Badge({
  children,
  variant = "info",
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}
