export default function FormField({ label, error, ...inputProps }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...inputProps} />
      {error && <small className="error">{error}</small>}
    </label>
  );
}
