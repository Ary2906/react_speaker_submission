import React from 'react';

function FormRadio({ label, name, value, onChange, options, required }) {
  return (
    <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
      <label style={{ marginBottom: 0, minWidth: '110px', textAlign: 'right' }}>
        {label}
      </label>
      <div className="radio-group" style={{ marginBottom: 0 }}>
        {options.map((option) => (
          <label key={option.value} style={{ marginBottom: 0 }}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(name, e.target.value)}
              required={required}
            />
            {' '}{option.label}
          </label>
        ))}
      </div>
    </div>
  );
}

export default FormRadio;
