import React from 'react';

function FormSelect({ label, id, name, value, onChange, options, required }) {
  return (
    <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
      <label htmlFor={id} style={{ marginBottom: 0, minWidth: '70px', textAlign: 'right' }}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        required={required}
        style={{ width: '250px', marginBottom: 0 }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FormSelect;
