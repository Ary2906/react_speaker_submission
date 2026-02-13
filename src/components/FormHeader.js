import React from 'react';

function FormHeader() {
  return (
    <div className="form-header">
      <h2>Speaker Submission</h2>
      <p>Want to speak at our fake conference?</p>
      <div style={{ width: '100%', textAlign: 'center', marginTop: '4px', color: '#555' }}>
        <span>Fill out this form.</span>
      </div>
    </div>
  );
}

export default FormHeader;
