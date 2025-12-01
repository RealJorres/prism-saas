export default function PageCard({ title, value, color }) {
  return (
    <div className={`card ${color}`}>
      <div className="card-content white-text">
        <span className="card-title">{title}</span>
        <h4>{value}</h4>
      </div>
    </div>
  )
}
