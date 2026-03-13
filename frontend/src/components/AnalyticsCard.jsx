export default function AnalyticsCard({ label, value, trend }) {
  return (
    <div className="analytics-card">
      <div className="analytics-label">{label}</div>
      <div className="analytics-value">{value}</div>
      {trend ? <div className="analytics-trend">{trend}</div> : null}
    </div>
  );
}
