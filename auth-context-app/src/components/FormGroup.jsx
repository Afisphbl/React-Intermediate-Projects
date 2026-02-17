function FormGroup({ label, type, value, onChange, id, placeholder, isValid }) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        id={id}
        placeholder={placeholder}
        className={!isValid ? "invalid" : ""}
      />
    </div>
  );
}

export default FormGroup;
