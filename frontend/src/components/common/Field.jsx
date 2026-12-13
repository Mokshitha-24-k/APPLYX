export default function Field({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input type={type} value={value ?? ""} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
