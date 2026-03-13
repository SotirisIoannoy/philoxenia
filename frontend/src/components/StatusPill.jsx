export default function StatusPill({ status }) {
  const normalized = (status || "").toLowerCase();
  return <span className={`status-pill ${normalized}`}>{status || "Unknown"}</span>;
}
