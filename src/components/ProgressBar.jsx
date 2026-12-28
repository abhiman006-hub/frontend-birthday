export default ({ value, max }) => (
  <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemax={max}><i style={{ width: `${(value / max) * 100}%` }} /></div>
);
