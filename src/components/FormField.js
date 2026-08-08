import React from 'react';

export default function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  as = 'input',
  placeholder,
  options,
  rows,
}) {
  const className = error ? 'error' : '';
  const shared = { name, value, onChange, className };

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      {as === 'textarea' && <textarea id={name} rows={rows} placeholder={placeholder} {...shared} />}
      {as === 'select' && (
        <select id={name} {...shared}>
          <option value="">{placeholder}</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      )}
      {as === 'input' && <input id={name} type={type} placeholder={placeholder} {...shared} />}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
