const FormField = (props) => {
  const {
    id,
    label,
    className,
    error,
    type,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    min,
    max,
    required,
  } = props
  const errorId = `${id}-error`

  const base =
    'mt-1 w-full border bg-black px-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none'
  const inputClass = error
    ? `${base} border-red-400`
    : `${base} border-neutral-700 focus:border-white`

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-wider text-neutral-400"
      >
        {label}
      </label>
      <input
        required={required}
        type={type}
        min={min}
        max={max}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
