import React from 'react';

function FormInput({ label, id, name, type, value, onChange, placeholder, required }) {
  return (
    <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
      <label htmlFor={id} style={{ marginBottom: 0, minWidth: '70px', textAlign: 'right' }}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        style={{ width: '250px', marginBottom: 0 }}
      />
    </div>
  );
}

export default FormInput;
