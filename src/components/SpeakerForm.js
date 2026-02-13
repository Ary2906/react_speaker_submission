import React, { useState } from 'react';
import FormInput from './FormInput';
import FormRadio from './FormRadio';
import FormSelect from './FormSelect';
import FormTextarea from './FormTextarea';
import FormCheckbox from './FormCheckbox';
import SubmitButton from './SubmitButton';

function SpeakerForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    talkType: '',
    tshirt: 'Extra Small',
    abstract: '',
    available: false
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!\n\nCheck the console for form data.');
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormInput
        label="Name"
        id="name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <FormInput
        label="Email"
        id="email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        required
      />
      
      <FormRadio
        label="Type of Talk"
        name="talkType"
        value={formData.talkType}
        onChange={handleChange}
        options={[
          { value: 'main', label: 'Main Stage' },
          { value: 'workshop', label: 'Workshop' }
        ]}
        required
      />
      
      <FormSelect
        label="T-Shirt Size"
        id="tshirt"
        name="tshirt"
        value={formData.tshirt}
        onChange={handleChange}
        options={['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large']}
        required
      />
      
      <FormTextarea
        label="Abstract"
        id="abstract"
        name="abstract"
        value={formData.abstract}
        onChange={handleChange}
        description="Describe your talk in 500 words or less"
        required
      />
      
      <div className="form-group full" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '12px' }}>
        <label style={{ marginBottom: 0, minWidth: '70px', marginTop: '8px', textAlign: 'right' }}></label>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div id="available-row" style={{ display: 'flex', alignItems: 'center', marginTop: '4px', gap: 0, width: '70%' }}>
            <FormCheckbox
              id="available"
              name="available"
              checked={formData.available}
              onChange={handleChange}
              label="I'm actually available the date of the talk"
            />
          </div>
        </div>
      </div>
      
      <div style={{ width: '70%', display: 'flex', flexDirection: 'row', alignItems: 'center', marginTop: 0, paddingLeft: '80px' }}>
        <SubmitButton />
      </div>
    </form>
  );
}

export default SpeakerForm;
