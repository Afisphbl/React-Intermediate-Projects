function Button({ className, icon = "", label, count = 0, onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {icon && <span className={`${className}__icon`}>{icon}</span>}
      <span>{label}</span>
      {count !== 0 && <span className={`${className}__count`}>{count}</span>}
    </button>
  );
}

export default Button;
