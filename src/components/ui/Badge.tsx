import "./badge.css";

export default function Badge({
  children,
  variant = "info",
}: any) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}
