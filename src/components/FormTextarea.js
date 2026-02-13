import React from 'react';

function FormTextarea({ label, id, name, value, onChange, description, required }) {
  return (
    <div className="form-group full" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '12px' }}>
      <label htmlFor={id} style={{ marginBottom: 0, minWidth: '70px', marginTop: '8px', textAlign: 'right' }}>
        {label}
      </label>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          required={required}
          style={{ width: '70%', marginBottom: '4px' }}
        />
        {description && <div className="desc">{description}</div>}
      </div>
    </div>
  );
}

export default FormTextarea;
