export default function TextAreaField({ label, value, onChange, placeholder = "", rows = 4 }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <textarea rows={rows} value={value ?? ""} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
