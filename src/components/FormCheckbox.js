import React from 'react';

function FormCheckbox({ id, name, checked, onChange, label }) {
  return (
    <>
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={(e) => onChange(name, e.target.checked)}
        style={{ marginBottom: 0 }}
      />
      <label htmlFor={id} style={{ marginBottom: 0 }}>
        {label}
      </label>
    </>
  );
}

export default FormCheckbox;
