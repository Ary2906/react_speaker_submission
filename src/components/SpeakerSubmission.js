import React from 'react';
import FormHeader from './FormHeader';
import SpeakerForm from './SpeakerForm';
import './SpeakerSubmission.css';

function SpeakerSubmission() {
  return (
    <div className="window">
      <div className="form-container">
        <FormHeader />
        <SpeakerForm />
      </div>
    </div>
  );
}

export default SpeakerSubmission;
